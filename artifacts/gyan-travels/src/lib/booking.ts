export const CITIES = [
  "Ahmedabad",
  "Bangalore",
  "Chennai",
  "Coimbatore",
  "Delhi",
  "Goa",
  "Hyderabad",
  "Jaipur",
  "Kochi",
  "Madikeri",
  "Mangalore",
  "Mumbai",
  "Mysore",
  "Pune",
  "Rajkot",
  "Vijayawada",
  "Vizag",
] as const;

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const MONTH_FULL = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function formatJourneyDate(date: Date): string {
  return `${String(date.getDate()).padStart(2, "0")} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function swapCities(fromCity: string, toCity: string): [string, string] {
  return [toCity, fromCity];
}

export function resolveCityOption(city: string): string {
  const normalized = city.trim().toLowerCase();
  const matched = CITIES.find((candidate) => candidate.toLowerCase() === normalized);
  return matched ?? city.trim();
}

export function buildRouteSelectionNotice(fromCity: string, toCity: string): {
  title: string;
  description: string;
} {
  return {
    title: `${fromCity} → ${toCity} selected`,
    description: "Choose your preferred travel date and seats above, then click Search.",
  };
}

export function isPastCalendarDate(year: number, month: number, day: number, referenceToday: Date = new Date()): boolean {
  const candidate = new Date(year, month, day);
  const startOfToday = new Date(
    referenceToday.getFullYear(),
    referenceToday.getMonth(),
    referenceToday.getDate(),
  );
  return candidate < startOfToday;
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function validateWaitlistEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}
