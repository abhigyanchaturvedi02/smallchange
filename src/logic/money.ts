export const rupees = (n: number) => `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;
const trim = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: n < 10 ? 2 : n < 100 ? 1 : 0 });
/** ₹1.5 crore reads better than ₹1,50,00,000. */
export function short(n: number): string {
  const size = Math.abs(n);
  const sign = n < 0 ? "−" : "";
  if (size >= 1e12) return `${sign}₹${trim(size / 1e12)} lakh crore`;
  if (size >= 1e7) return `${sign}₹${trim(size / 1e7)} crore`;
  if (size >= 1e5) return `${sign}₹${trim(size / 1e5)} lakh`;
  return rupees(n);
}
