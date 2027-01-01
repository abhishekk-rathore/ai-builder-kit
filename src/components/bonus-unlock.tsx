"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { site } from "@content/site";
import { IconX } from "@/components/icons";
import {
  readLocalStore,
  subscribeLocalStore,
  writeLocalStore,
} from "@/lib/local-store";
import {
  isLaunchPostUrl,
  parseUnlockState,
  UNLOCK_STORAGE_KEY,
  type UnlockState,
} from "@/lib/unlock";

function save(state: UnlockState) {
  writeLocalStore(UNLOCK_STORAGE_KEY, JSON.stringify(state));
}

export function BonusUnlock({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(
    subscribeLocalStore,
    () => readLocalStore(UNLOCK_STORAGE_KEY) ?? "",
    () => "",
  );
  const stored = useMemo(() => parseUnlockState(raw || null), [raw]);
  const [draftUrl, setDraftUrl] = useState("");
  const [error, setError] = useState("");

  const postUrl = draftUrl || stored.postUrl;
  const validPost = isLaunchPostUrl(postUrl);

  function markFollowed() {
    const value = postUrl.trim();
    save({
      followed: true,
      postUrl: isLaunchPostUrl(value) ? value : stored.postUrl,
      unlocked: isLaunchPostUrl(value) || isLaunchPostUrl(stored.postUrl),
    });
  }

  function submitPost(event: React.FormEvent) {
    event.preventDefault();
    const value = postUrl.trim();
    if (!isLaunchPostUrl(value)) {
      setError(
        `Paste a link like https://x.com/${site.xHandle}/status/1234567890`,
      );
      return;
    }
    setError("");
    const next: UnlockState = {
      followed: stored.followed,
      postUrl: value,
      unlocked: stored.followed && isLaunchPostUrl(value),
    };
    save(next);
  }

  if (stored.unlocked) {
    return <>{children}</>;
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Bonus pack</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Unlock the bonus pack
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        Two honor-system steps. This static site cannot verify follows. After you open the
        follow button and paste a valid launch-post link, the pack unlocks in this browser.
      </p>

      <ol className="mt-6 grid gap-4">
        <li className="rounded-xl border border-border bg-background p-4">
          <p className="text-sm font-medium">1. Follow @{site.xHandle} on X</p>
          <p className="mt-1 text-sm leading-6 text-muted">
            Opens the follow dialog in a new tab. Clicking the button marks this step done
            on this device.
          </p>
          <a
            href={site.followIntentUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={markFollowed}
            className="mt-3 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background"
          >
            <IconX className="h-4 w-4" />
            {site.followLabel}
          </a>
          {stored.followed ? (
            <p className="mt-2 text-sm text-accent">Follow step marked done on this device.</p>
          ) : null}
        </li>

        <li className="rounded-xl border border-border bg-background p-4">
          <p className="text-sm font-medium">2. Paste the launch post link</p>
          <p className="mt-1 text-sm leading-6 text-muted">
            Accepts an x.com or twitter.com link for @{site.xHandle} with a status id.
          </p>
          {site.launchPostUrl ? (
            <a
              href={site.launchPostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium"
            >
              Open the launch post
            </a>
          ) : null}
          <form onSubmit={submitPost} className="mt-3 grid gap-2">
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted">Launch post URL</span>
              <input
                value={postUrl}
                onChange={(event) => setDraftUrl(event.target.value)}
                placeholder={`https://x.com/${site.xHandle}/status/…`}
                className="h-11 rounded-xl border border-border bg-card px-3 outline-none ring-ring focus:ring-2"
              />
            </label>
            {error ? <p className="text-sm text-danger">{error}</p> : null}
            {validPost ? (
              <p className="text-sm text-accent">Launch post link looks valid.</p>
            ) : null}
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-4 text-sm font-medium text-accent-fg"
            >
              Unlock bonus pack
            </button>
          </form>
        </li>
      </ol>
    </section>
  );
}
