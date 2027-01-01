import type { SprintSnapshot } from "./types";

/**
 * Live 30-day build-in-public sprint.
 * Update the snapshots array when you have a new real count.
 * Do not add estimated, projected, or rounded numbers.
 */
export const sprint = {
  title: "30-day X sprint",
  startedOn: "2026-12-31",
  endsOn: "2027-01-29",
  startFollowers: 774,
  goalFollowers: 2000,
  goalVerifiedFollowers: 500,
  monetizationNote:
    "The verified-follower goal is for X monetization eligibility. Counts below are the numbers recorded so far.",
  snapshots: [
    {
      date: "2026-12-31",
      followers: 774,
      verifiedFollowers: null,
    },
    {
      date: "2027-01-01",
      followers: 799,
      verifiedFollowers: 285,
    },
  ] satisfies SprintSnapshot[],
};

export function latestSnapshot() {
  return sprint.snapshots[sprint.snapshots.length - 1];
}
