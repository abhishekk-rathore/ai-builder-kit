"use client";

import { useMemo, useState } from "react";
import {
  buildSystemPrompt,
  businessTypes,
  generatorRules,
  languages,
  tones,
} from "@content/generator";
import type { BusinessTypeId, LanguageId, ToneId } from "@content/types";
import { CopyButton } from "@/components/copy-button";
import { ShareOnX } from "@/components/share-on-x";
import { site } from "@content/site";

export function SystemPromptGenerator() {
  const [businessName, setBusinessName] = useState("Sunrise Clinic");
  const [city, setCity] = useState("Noida");
  const [businessType, setBusinessType] = useState<BusinessTypeId>("clinic");
  const [language, setLanguage] = useState<LanguageId>("hinglish");
  const [tone, setTone] = useState<ToneId>("warm");
  const [rules, setRules] = useState<string[]>(
    generatorRules.filter((rule) => rule.defaultOn).map((rule) => rule.id),
  );

  const prompt = useMemo(
    () =>
      buildSystemPrompt({
        businessName,
        city,
        businessType,
        language,
        tone,
        rules,
      }),
    [businessName, city, businessType, language, tone, rules],
  );

  function toggleRule(id: string) {
    setRules((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <section id="generator" className="scroll-mt-24 rounded-2xl border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">System prompt generator</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Pick a business type, language, tone, and rules. Copy the system prompt into your
            agent. Edit the name and city so the prompt matches a real front desk.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={prompt} />
          <ShareOnX
            text={`System prompt generator for voice agents — free on ${site.author}'s Builder Toolkit. Follow @${site.xHandle}`}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="grid gap-3">
          <label className="grid gap-1.5 text-sm">
            <span className="text-muted">Business name</span>
            <input
              value={businessName}
              onChange={(event) => setBusinessName(event.target.value)}
              className="h-11 rounded-xl border border-border bg-background px-3 outline-none ring-ring focus:ring-2"
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="text-muted">City</span>
            <input
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="h-11 rounded-xl border border-border bg-background px-3 outline-none ring-ring focus:ring-2"
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="text-muted">Business type</span>
            <select
              value={businessType}
              onChange={(event) => setBusinessType(event.target.value as BusinessTypeId)}
              className="h-11 rounded-xl border border-border bg-background px-3 outline-none ring-ring focus:ring-2"
            >
              {businessTypes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted">Language</span>
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value as LanguageId)}
                className="h-11 rounded-xl border border-border bg-background px-3 outline-none ring-ring focus:ring-2"
              >
                {languages.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="text-muted">Tone</span>
              <select
                value={tone}
                onChange={(event) => setTone(event.target.value as ToneId)}
                className="h-11 rounded-xl border border-border bg-background px-3 outline-none ring-ring focus:ring-2"
              >
                {tones.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <fieldset className="grid gap-2">
            <legend className="text-sm text-muted">Rules</legend>
            {generatorRules.map((rule) => (
              <label key={rule.id} className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={rules.includes(rule.id)}
                  onChange={() => toggleRule(rule.id)}
                  className="mt-1"
                />
                <span>{rule.label}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <pre className="min-h-72 overflow-auto rounded-xl border border-border bg-background p-4 font-mono text-[12.5px] leading-6 whitespace-pre-wrap">
          {prompt}
        </pre>
      </div>
    </section>
  );
}
