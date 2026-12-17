export function formatLakhsToINR(lakhs: number): string {
  if (lakhs >= 100) {
    const crores = lakhs / 100;
    const formatted = Number.isInteger(crores)
      ? crores.toString()
      : crores.toFixed(2).replace(/\.?0+$/, "");
    return `₹${formatted} Cr`;
  }
  return `₹${lakhs} Lakhs`;
}

export function formatIsoDateReadable(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function getBhkSummary(bhkCounts: number[]): string {
  const unique = Array.from(new Set(bhkCounts)).sort((a, b) => a - b);
  if (unique.length === 0) return "Apartments";
  if (unique.length === 1) return `${unique[0]} BHK`;
  const last = unique[unique.length - 1];
  const rest = unique.slice(0, -1).join(", ");
  return `${rest} & ${last} BHK`;
}
