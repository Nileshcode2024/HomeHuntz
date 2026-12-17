import { NextRequest, NextResponse } from "next/server";
import { getSupabasePublicClient } from "@/lib/supabase/client";

const INDIAN_MOBILE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Basic sliding-window IP rate limiter (per warm serverless instance)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const ipLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipLog.set(ip, timestamps);
  return false;
}

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-nf-client-connection-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "127.0.0.1"
  );
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiries sent from your connection. Please wait a few minutes or message us on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = (await req.json()) as {
      name?: string;
      mobile?: string;
      email?: string;
      preferredBhk?: string;
      message?: string;
      projectName?: string;
      pageUrl?: string;
      source?: string;
      "bot-field"?: string;
    };

    // Honeypot check: silently succeed or reject spam bots
    if (body["bot-field"] && body["bot-field"].trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam check failed." },
        { status: 400 }
      );
    }

    const name = (body.name ?? "").trim();
    const mobile = (body.mobile ?? "").replace(/\s+/g, "").trim();
    const email = (body.email ?? "").trim();
    const preferredBhk = (body.preferredBhk ?? "").trim();
    const projectName = (body.projectName ?? "Pune Project").trim();
    const pageUrl = (body.pageUrl ?? "").trim();
    const source = body.source === "advertise" ? "advertise" : "web";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide a valid name (2–100 characters).",
        },
        { status: 400 }
      );
    }

    if (!INDIAN_MOBILE_REGEX.test(mobile)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please enter a valid 10-digit Indian mobile number starting with 6–9 (optional +91).",
        },
        { status: 400 }
      );
    }

    if (email && !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `HH-${Date.now().toString(36).toUpperCase()}`;
    const leadPayload = {
      referenceId,
      name,
      mobile,
      email,
      preferredBhk,
      projectName,
      pageUrl,
      submittedAt: new Date().toISOString(),
    };

    // 0. Persist lead in Supabase (public.enquiries) when configured
    const supabase = getSupabasePublicClient();
    if (supabase) {
      try {
        const slugMatch = pageUrl.match(/\/projects\/([^/?#]+)/);
        const extractedSlug = slugMatch?.[1] ?? null;
        let resolvedProjectId: number | null = null;
        let resolvedProjectSlug: string | null = extractedSlug;

        if (extractedSlug) {
          const { data: projectRef } = await supabase
            .from("projects")
            .select("id, slug")
            .eq("slug", extractedSlug)
            .maybeSingle();
          if (projectRef) {
            resolvedProjectId = projectRef.id as number;
            resolvedProjectSlug = projectRef.slug as string;
          }
        } else if (projectName) {
          const { data: projectRef } = await supabase
            .from("projects")
            .select("id, slug")
            .ilike("name", projectName)
            .maybeSingle();
          if (projectRef) {
            resolvedProjectId = projectRef.id as number;
            resolvedProjectSlug = projectRef.slug as string;
          }
        }

        const { error: insertError } = await supabase.from("enquiries").insert({
          reference_id: referenceId,
          project_id: resolvedProjectId,
          project_slug: resolvedProjectSlug,
          project_name: projectName,
          name,
          mobile,
          email: email || null,
          preferred_bhk: preferredBhk || null,
          page_url: pageUrl || null,
          source,
        });

        if (insertError) {
          console.error("Supabase enquiry insert error:", insertError.message);
        }
      } catch (err) {
        console.error("Supabase enquiry persistence error:", err);
      }
    }

    // 1. Store lead via Netlify Forms when deployed on Netlify
    const siteUrl = process.env.URL || process.env.SITE_URL;
    if (process.env.NETLIFY === "true" && siteUrl) {
      try {
        const formBody = new URLSearchParams({
          "form-name": "project-enquiry",
          name,
          mobile,
          email,
          preferredBhk,
          projectName,
          pageUrl,
          "bot-field": "",
        });
        await fetch(`${siteUrl.replace(/\/+$/, "")}/__forms.html`, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: formBody.toString(),
        });
      } catch (err) {
        console.error("Netlify Forms forwarding error:", err);
      }
    }

    // 2. Send notification email via Resend if configured
    const notifyEmail = process.env.NOTIFY_EMAIL;
    const resendKey = process.env.RESEND_API_KEY;
    if (notifyEmail && resendKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from:
              process.env.RESEND_FROM_EMAIL ||
              "HomeHuntz <onboarding@resend.dev>",
            to: [notifyEmail],
            subject: `[HomeHuntz Lead ${referenceId}] ${projectName} — ${name}`,
            text: [
              `New Pune Property Enquiry (${referenceId})`,
              `Project: ${projectName}`,
              `Name: ${name}`,
              `Mobile: ${mobile}`,
              `Email: ${email || "Not provided"}`,
              `Preferred BHK: ${preferredBhk || "Any"}`,
              `Page URL: ${pageUrl || "N/A"}`,
              `Timestamp: ${leadPayload.submittedAt}`,
            ].join("\n"),
          }),
        });
      } catch (err) {
        console.error("Email notification error:", err);
      }
    } else if (notifyEmail) {
      console.info(
        `[Enquiry ${referenceId}] Notify target ${notifyEmail} (configure RESEND_API_KEY to dispatch live email):`,
        leadPayload
      );
    }

    // 3. Optional Google Sheets webhook
    const sheetsWebhook = process.env.SHEETS_WEBHOOK_URL;
    if (sheetsWebhook) {
      try {
        await fetch(sheetsWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadPayload),
        });
      } catch (err) {
        console.error("Google Sheets webhook error:", err);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Enquiry submitted successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
