"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Checklist } from "@content/types";
import { IconCheck } from "@/components/icons";
import {
  readLocalStore,
  subscribeLocalStore,
  writeLocalStore,
} from "@/lib/local-store";

function storageKey(id: string) {
  return `checklist:${id}`;
}

function parseChecked(raw: string | null): Record<string, boolean> {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

export function ChecklistBoard({ checklist }: { checklist: Checklist }) {
  const raw = useSyncExternalStore(
    subscribeLocalStore,
    () => readLocalStore(storageKey(checklist.id)) ?? "",
    () => "",
  );
  const checked = useMemo(() => parseChecked(raw || null), [raw]);

  const done = useMemo(
    () => checklist.items.filter((item) => checked[item.id]).length,
    [checked, checklist.items],
  );

  function toggle(id: string) {
    const next = { ...checked, [id]: !checked[id] };
    writeLocalStore(storageKey(checklist.id), JSON.stringify(next));
  }

  function reset() {
    writeLocalStore(storageKey(checklist.id), JSON.stringify({}));
  }

  return (
    <section
      id={checklist.id}
      className="scroll-mt-24 rounded-2xl border border-border bg-card p-4 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{checklist.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{checklist.description}</p>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm text-muted">
            {done}/{checklist.items.length} done
          </p>
          <button
            type="button"
            onClick={reset}
            className="text-sm font-medium text-accent hover:underline"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-background">
        <div
          className="h-full rounded-full bg-accent transition-all"
          style={{ width: `${(done / checklist.items.length) * 100}%` }}
        />
      </div>

      <ul className="mt-5 grid gap-2">
        {checklist.items.map((item) => {
          const isOn = Boolean(checked[item.id]);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className={`flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left transition ${
                  isOn
                    ? "border-accent/40 bg-accent-soft"
                    : "border-border bg-background hover:border-border-strong"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    isOn ? "border-accent bg-accent text-accent-fg" : "border-border-strong"
                  }`}
                >
                  {isOn ? <IconCheck className="h-3.5 w-3.5" /> : null}
                </span>
                <span>
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{item.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
