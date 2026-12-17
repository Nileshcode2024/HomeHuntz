"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

export interface EnquiryTarget {
  projectName: string;
  locality?: string;
  configurations?: string[];
  intentLabel?: string;
  badgeText?: string;
  submitLabel?: string;
  hideConfiguration?: boolean;
  source?: "web" | "advertise";
}

interface EnquiryContextValue {
  isOpen: boolean;
  target: EnquiryTarget;
  openEnquiry: (target?: Partial<EnquiryTarget>) => void;
  closeEnquiry: () => void;
}

const DEFAULT_TARGET: EnquiryTarget = {
  projectName: "Pune New-Launch Projects",
  intentLabel: "Contact Builder / Send Enquiry",
};

const EnquiryContext = createContext<EnquiryContextValue>({
  isOpen: false,
  target: DEFAULT_TARGET,
  openEnquiry: () => {},
  closeEnquiry: () => {},
});

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [target, setTarget] = useState<EnquiryTarget>(DEFAULT_TARGET);

  const openEnquiry = useCallback((next?: Partial<EnquiryTarget>) => {
    setTarget({
      projectName: next?.projectName || DEFAULT_TARGET.projectName,
      locality: next?.locality,
      configurations: next?.configurations,
      intentLabel: next?.intentLabel || DEFAULT_TARGET.intentLabel,
      badgeText: next?.badgeText,
      submitLabel: next?.submitLabel,
      hideConfiguration: next?.hideConfiguration,
      source: next?.source,
    });
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryContext.Provider
      value={{ isOpen, target, openEnquiry, closeEnquiry }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  return useContext(EnquiryContext);
}
