import test from "node:test";
import assert from "node:assert/strict";
import {
  CITIES,
  formatJourneyDate,
  swapCities,
  resolveCityOption,
  buildRouteSelectionNotice,
  isPastCalendarDate,
  getDaysInMonth,
  validateWaitlistEmail,
} from "./booking";

test("formatJourneyDate formats single-digit days with leading zero", () => {
  const d = new Date(2026, 4, 5); // 05 May 2026
  assert.equal(formatJourneyDate(d), "05 May 2026");
});

test("swapCities swaps origin and destination cleanly", () => {
  assert.deepEqual(swapCities("Bangalore", "Kochi"), ["Kochi", "Bangalore"]);
});

test("CITIES includes all route endpoints and resolveCityOption normalizes casing", () => {
  for (const city of ["Madikeri", "Coimbatore", "Ahmedabad", "Rajkot", "Vijayawada", "Vizag", "Mangalore"]) {
    assert.ok((CITIES as readonly string[]).includes(city), `${city} missing from CITIES`);
  }
  assert.equal(resolveCityOption("  madikeri "), "Madikeri");
  assert.equal(resolveCityOption("coimbatore"), "Coimbatore");
});

test("buildRouteSelectionNotice produces clear confirmation copy", () => {
  const notice = buildRouteSelectionNotice("Madikeri", "Coimbatore");
  assert.equal(notice.title, "Madikeri → Coimbatore selected");
  assert.match(notice.description, /travel date/i);
});

test("isPastCalendarDate distinguishes yesterday, today, and tomorrow", () => {
  const today = new Date(2026, 11, 12, 15, 30);
  assert.equal(isPastCalendarDate(2026, 11, 11, today), true);
  assert.equal(isPastCalendarDate(2026, 11, 12, today), false);
  assert.equal(isPastCalendarDate(2026, 11, 13, today), false);
});

test("getDaysInMonth handles leap years and standard months", () => {
  assert.equal(getDaysInMonth(2024, 1), 29);
  assert.equal(getDaysInMonth(2025, 1), 28);
  assert.equal(getDaysInMonth(2026, 11), 31);
});

test("validateWaitlistEmail accepts valid emails and rejects invalid ones", () => {
  assert.equal(validateWaitlistEmail("traveller@example.com"), true);
  assert.equal(validateWaitlistEmail("  invalid-email  "), false);
  assert.equal(validateWaitlistEmail(""), false);
});
