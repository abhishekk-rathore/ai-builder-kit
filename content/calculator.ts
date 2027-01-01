/**
 * Neutral placeholder defaults for the voice-agent cost calculator.
 * These are example values so the form is usable. They are not vendor prices.
 */
export const calculatorDefaults = {
  callsPerDay: 40,
  avgMinutes: 3,
  sttPerMinute: 0.01,
  llmPerMinute: 0.02,
  ttsPerMinute: 0.015,
  telephonyPerMinute: 0.012,
  daysPerMonth: 30,
} as const;

export const calculatorDisclaimer =
  "Example values only. Replace every rate with the quote from your own vendors. These defaults are not real prices from any speech, model, or telephony provider.";
