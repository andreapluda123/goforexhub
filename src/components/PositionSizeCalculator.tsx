"use client";

import { useState } from "react";
import { Dictionary } from "@/i18n/dictionaries";

export default function PositionSizeCalculator({ dict }: { dict: Dictionary }) {
  const t = dict.guides.calc;
  const [balance, setBalance] = useState("5000");
  const [risk, setRisk] = useState("1");
  const [stop, setStop] = useState("25");
  const [pipValue, setPipValue] = useState("10");

  const b = parseFloat(balance);
  const r = parseFloat(risk);
  const s = parseFloat(stop);
  const p = parseFloat(pipValue);
  const valid = b > 0 && r > 0 && s > 0 && p > 0;
  const riskAmount = valid ? (b * r) / 100 : 0;
  const lots = valid ? riskAmount / (s * p) : 0;

  const field = (label: string, value: string, set: (v: string) => void) => (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <input
        type="number"
        min="0"
        step="any"
        inputMode="decimal"
        value={value}
        onChange={(e) => set(e.target.value)}
        className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:border-brand"
      />
    </label>
  );

  return (
    <div className="card my-6 space-y-4 p-5">
      <h3 className="font-semibold">{t.title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {field(t.balance, balance, setBalance)}
        {field(t.risk, risk, setRisk)}
        {field(t.stop, stop, setStop)}
        {field(t.pipValue, pipValue, setPipValue)}
      </div>
      <div className="rounded-lg bg-surface-2 p-4 text-sm">
        {valid ? (
          <div className="space-y-1">
            <p>
              {t.lots}: <strong className="text-lg">{lots.toFixed(2)}</strong> {t.lotsUnit} (
              {(lots * 100).toFixed(1)} {t.microLots})
            </p>
            <p className="text-muted">
              {t.riskAmount}: {riskAmount.toFixed(2)}
            </p>
          </div>
        ) : (
          <p className="text-muted">{t.invalid}</p>
        )}
      </div>
    </div>
  );
}
