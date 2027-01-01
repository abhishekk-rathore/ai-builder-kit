import { latestSnapshot, sprint } from "@content/sprint";
import { formatDate, formatNumber } from "@/lib/format";

function Bar({
  label,
  value,
  goal,
}: {
  label: string;
  value: number;
  goal: number;
}) {
  const pct = Math.min(100, (value / goal) * 100);
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <p className="text-sm text-muted">{label}</p>
        <p className="text-sm font-medium">
          {formatNumber(value)} / {formatNumber(goal)}
        </p>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-background">
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function SprintProgress() {
  const latest = latestSnapshot();
  const maxFollowers = Math.max(
    sprint.goalFollowers,
    ...sprint.snapshots.map((item) => item.followers),
  );

  return (
    <section className="rounded-2xl border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-wide text-accent uppercase">Build in public</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">{sprint.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Goal: {formatNumber(sprint.startFollowers)} → {formatNumber(sprint.goalFollowers)}{" "}
            followers and {formatNumber(sprint.goalVerifiedFollowers)} verified followers for X
            monetization. Started {formatDate(sprint.startedOn)}. {sprint.monetizationNote}
          </p>
        </div>
        <p className="text-sm text-muted">Updated {formatDate(latest.date)}</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Bar label="Followers" value={latest.followers} goal={sprint.goalFollowers} />
        {latest.verifiedFollowers !== null ? (
          <Bar
            label="Verified followers"
            value={latest.verifiedFollowers}
            goal={sprint.goalVerifiedFollowers}
          />
        ) : (
          <p className="text-sm text-muted">Verified follower count has not been recorded yet.</p>
        )}
      </div>

      <div className="mt-8">
        <p className="text-sm font-medium">Recorded follower counts</p>
        <div className="mt-4 flex h-40 items-end gap-6">
          {sprint.snapshots.map((snapshot) => {
            const height = (snapshot.followers / maxFollowers) * 100;
            return (
              <div key={snapshot.date} className="flex h-full flex-1 flex-col justify-end">
                <p className="mb-2 text-center text-sm font-medium">
                  {formatNumber(snapshot.followers)}
                </p>
                <div
                  className="mx-auto w-full max-w-24 rounded-t-lg bg-accent/80"
                  style={{ height: `${Math.max(height, 8)}%` }}
                />
                <p className="mt-2 text-center text-xs text-muted">{formatDate(snapshot.date)}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">
          Only recorded counts are shown. Start: {formatNumber(sprint.startFollowers)} followers
          on {formatDate(sprint.startedOn)}. Latest: {formatNumber(latest.followers)} followers
          {latest.verifiedFollowers !== null
            ? ` and ${formatNumber(latest.verifiedFollowers)} verified followers`
            : ""}{" "}
          on {formatDate(latest.date)}.
        </p>
      </div>
    </section>
  );
}
