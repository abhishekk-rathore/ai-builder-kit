"use client";

import { useMemo, useState } from "react";
import { calculatorDefaults, calculatorDisclaimer } from "@content/calculator";
import { formatMoney, formatNumber } from "@/lib/format";

type Fields = {
  callsPerDay: number;
  avgMinutes: number;
  sttPerMinute: number;
  llmPerMinute: number;
  ttsPerMinute: number;
  telephonyPerMinute: number;
};

function Field({
  label,
  hint,
  value,
  onChange,
  step = "1",
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  step?: string;
}) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="text-muted">{label}</span>
      <input
        type="number"
        min="0"
        step={step}
        value={Number.isFinite(value) ? value : 0}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-11 rounded-xl border border-border bg-background px-3 outline-none ring-ring focus:ring-2"
      />
      {hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export function CostCalculator() {
  const [fields, setFields] = useState<Fields>({
    callsPerDay: calculatorDefaults.callsPerDay,
    avgMinutes: calculatorDefaults.avgMinutes,
    sttPerMinute: calculatorDefaults.sttPerMinute,
    llmPerMinute: calculatorDefaults.llmPerMinute,
    ttsPerMinute: calculatorDefaults.ttsPerMinute,
    telephonyPerMinute: calculatorDefaults.telephonyPerMinute,
  });

  const result = useMemo(() => {
    const minutesPerMonth =
      fields.callsPerDay * fields.avgMinutes * calculatorDefaults.daysPerMonth;
    const stt = minutesPerMonth * fields.sttPerMinute;
    const llm = minutesPerMonth * fields.llmPerMinute;
    const tts = minutesPerMonth * fields.ttsPerMinute;
    const telephony = minutesPerMonth * fields.telephonyPerMinute;
    return {
      minutesPerMonth,
      stt,
      llm,
      tts,
      telephony,
      total: stt + llm + tts + telephony,
    };
  }, [fields]);

  function update<K extends keyof Fields>(key: K, value: number) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  return (
    <section id="calculator" className="scroll-mt-24 rounded-2xl border border-border bg-card p-4 sm:p-6">
      <h2 className="text-xl font-semibold tracking-tight">Voice agent cost calculator</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Estimate a monthly bill from calls per day, average minutes, and the per-minute rates
        you enter. Monthly minutes = calls/day × average minutes × {calculatorDefaults.daysPerMonth}.
      </p>
      <p className="mt-3 rounded-xl border border-border bg-background px-3 py-2 text-sm leading-6 text-muted">
        {calculatorDisclaimer}
      </p>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            label="Calls per day"
            value={fields.callsPerDay}
            onChange={(value) => update("callsPerDay", value)}
          />
          <Field
            label="Average minutes per call"
            value={fields.avgMinutes}
            onChange={(value) => update("avgMinutes", value)}
            step="0.1"
          />
          <Field
            label="Speech-to-text per minute (USD)"
            hint="Example value — replace with your quote"
            value={fields.sttPerMinute}
            onChange={(value) => update("sttPerMinute", value)}
            step="0.001"
          />
          <Field
            label="LLM per minute (USD)"
            hint="Example value — replace with your quote"
            value={fields.llmPerMinute}
            onChange={(value) => update("llmPerMinute", value)}
            step="0.001"
          />
          <Field
            label="Text-to-speech per minute (USD)"
            hint="Example value — replace with your quote"
            value={fields.ttsPerMinute}
            onChange={(value) => update("ttsPerMinute", value)}
            step="0.001"
          />
          <Field
            label="Telephony per minute (USD)"
            hint="Example value — replace with your quote"
            value={fields.telephonyPerMinute}
            onChange={(value) => update("telephonyPerMinute", value)}
            step="0.001"
          />
        </div>

        <div className="rounded-xl border border-border bg-background p-4">
          <p className="text-sm text-muted">Estimated monthly cost</p>
          <p className="mt-1 text-4xl font-semibold tracking-tight">{formatMoney(result.total)}</p>
          <p className="mt-2 text-sm text-muted">
            {formatNumber(result.minutesPerMonth)} minutes / month
          </p>
          <dl className="mt-5 grid gap-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Speech-to-text</dt>
              <dd>{formatMoney(result.stt)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">LLM</dt>
              <dd>{formatMoney(result.llm)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Text-to-speech</dt>
              <dd>{formatMoney(result.tts)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Telephony</dt>
              <dd>{formatMoney(result.telephony)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
