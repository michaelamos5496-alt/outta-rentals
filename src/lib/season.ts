export type Season = "christmas" | "new-year";

/**
 * Which seasonal theme is on — the single date rule behind the nav lights,
 * falling snow/confetti, logo, favicon, hero and greeting envelope.
 * Christmas: 1 – 30 Dec. New Year: 31 Dec – 6 Jan. Otherwise none.
 */
export function getSeason(now = new Date()): Season | null {
  const month = now.getMonth(); // 0 = Jan, 11 = Dec
  const day = now.getDate();
  if (month === 11) return day === 31 ? "new-year" : "christmas";
  if (month === 0 && day <= 6) return "new-year";
  return null;
}

/** The year being welcomed: on 31 Dec that's already next year. */
export function getNewYear(now = new Date()): number {
  return now.getFullYear() + (now.getMonth() === 11 ? 1 : 0);
}
