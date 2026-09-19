"use client";

import { useState } from "react";
import type { ToolKey } from "@/data/toolSlugs";

type L = Record<string, string>;

const fmt = (n: number, d = 2) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

function Field({ label, value, set, step = "any" }: { label: string; value: string; set: (v: string) => void; step?: string }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <input
        type="number"
        min="0"
        step={step}
        inputMode="decimal"
        value={value}
        onChange={(e) => set(e.target.value)}
        className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:border-brand"
      />
    </label>
  );
}

function Select({ label, value, set, options }: { label: string; value: string; set: (v: string) => void; options: { v: string; t: string }[] }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <select
        value={value}
        onChange={(e) => set(e.target.value)}
        className="w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:border-brand"
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>{o.t}</option>
        ))}
      </select>
    </label>
  );
}

function Result({ children }: { children: React.ReactNode }) {
  return <div className="space-y-1 rounded-lg bg-surface-2 p-4 text-sm">{children}</div>;
}

function Row({ k, v, big }: { k: string; v: string; big?: boolean }) {
  return (
    <p>
      {k}: <strong className={big ? "text-lg" : ""}>{v}</strong>
    </p>
  );
}

function PositionSize({ l }: { l: L }) {
  const [balance, setBalance] = useState("5000");
  const [risk, setRisk] = useState("1");
  const [stop, setStop] = useState("25");
  const [preset, setPreset] = useState("10");
  const [pipValue, setPipValue] = useState("10");
  const b = parseFloat(balance), r = parseFloat(risk), s = parseFloat(stop), p = parseFloat(pipValue);
  const ok = b > 0 && r > 0 && s > 0 && p > 0;
  const amount = ok ? (b * r) / 100 : 0;
  const lots = ok ? amount / (s * p) : 0;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={l.balance} value={balance} set={setBalance} />
        <Field label={l.risk} value={risk} set={setRisk} />
        <Field label={l.stop} value={stop} set={setStop} />
        <Select
          label={l.preset}
          value={preset}
          set={(v) => { setPreset(v); if (v !== "custom") setPipValue(v); }}
          options={[
            { v: "10", t: l.p10 },
            { v: "6.7", t: l.p67 },
            { v: "11", t: l.p11 },
            { v: "7.3", t: l.p73 },
            { v: "custom", t: l.custom },
          ]}
        />
        <Field label={l.pipValue} value={pipValue} set={(v) => { setPipValue(v); setPreset("custom"); }} />
      </div>
      <Result>
        {ok ? (
          <>
            <Row k={l.lots} v={`${fmt(lots)} ${l.lotsUnit}`} big />
            <Row k={l.units} v={fmt(lots * 100000, 0)} />
            <Row k={l.riskAmount} v={fmt(amount)} />
          </>
        ) : (
          <p className="text-muted">{l.invalid}</p>
        )}
      </Result>
    </div>
  );
}

function PipValue({ l }: { l: L }) {
  const [lots, setLots] = useState("1");
  const [pipSize, setPipSize] = useState("0.0001");
  const [rate, setRate] = useState("1");
  const q = parseFloat(lots), ps = parseFloat(pipSize), rt = parseFloat(rate);
  const ok = q > 0 && ps > 0 && rt > 0;
  const inQuote = ok ? ps * q * 100000 : 0;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={l.lots} value={lots} set={setLots} />
        <Select label={l.pipSize} value={pipSize} set={setPipSize} options={[{ v: "0.0001", t: l.pip4 }, { v: "0.01", t: l.pip2 }]} />
        <Field label={l.rate} value={rate} set={setRate} />
      </div>
      <Result>
        {ok ? (
          <>
            <Row k={l.inQuote} v={fmt(inQuote)} />
            <Row k={l.inAccount} v={fmt(inQuote * rt)} big />
            <Row k={l.perLot} v={fmt(ps * 100000 * rt)} />
          </>
        ) : (
          <p className="text-muted">{l.invalid}</p>
        )}
      </Result>
    </div>
  );
}

function Margin({ l }: { l: L }) {
  const [lots, setLots] = useState("1");
  const [contract, setContract] = useState("100000");
  const [rate, setRate] = useState("1.10");
  const [lev, setLev] = useState("30");
  const q = parseFloat(lots), c = parseFloat(contract), rt = parseFloat(rate), lv = parseFloat(lev);
  const ok = q > 0 && c > 0 && rt > 0 && lv > 0;
  const notional = ok ? q * c * rt : 0;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={l.lots} value={lots} set={setLots} />
        <Field label={l.contract} value={contract} set={setContract} />
        <Field label={l.rate} value={rate} set={setRate} />
        <Field label={l.leverage} value={lev} set={setLev} />
      </div>
      <Result>
        {ok ? (
          <>
            <Row k={l.margin} v={fmt(notional / lv)} big />
            <Row k={l.notional} v={fmt(notional)} />
            <Row k={l.marginPct} v={`${fmt(100 / lv)}%`} />
          </>
        ) : (
          <p className="text-muted">{l.invalid}</p>
        )}
      </Result>
    </div>
  );
}

function RiskReward({ l }: { l: L }) {
  const [entry, setEntry] = useState("1.0850");
  const [stop, setStop] = useState("1.0820");
  const [target, setTarget] = useState("1.0940");
  const [pipSize, setPipSize] = useState("0.0001");
  const [win, setWin] = useState("40");
  const e = parseFloat(entry), s = parseFloat(stop), t = parseFloat(target), ps = parseFloat(pipSize), w = parseFloat(win) / 100;
  const long = t > e;
  const okDir = e > 0 && s > 0 && t > 0 && (long ? s < e : s > e);
  const riskPips = okDir ? Math.abs(e - s) / ps : 0;
  const rewardPips = okDir ? Math.abs(t - e) / ps : 0;
  const rr = riskPips > 0 ? rewardPips / riskPips : 0;
  const be = rr > 0 ? 100 / (1 + rr) : 0;
  const exp = rr > 0 && w >= 0 && w <= 1 ? w * rr - (1 - w) : NaN;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={l.entry} value={entry} set={setEntry} />
        <Field label={l.stop} value={stop} set={setStop} />
        <Field label={l.target} value={target} set={setTarget} />
        <Select label={l.pipSize} value={pipSize} set={setPipSize} options={[{ v: "0.0001", t: l.pip4 }, { v: "0.01", t: l.pip2 }]} />
        <Field label={l.winRate} value={win} set={setWin} />
      </div>
      <Result>
        {okDir && rr > 0 ? (
          <>
            <Row k={l.direction} v={long ? l.long : l.short} />
            <Row k={l.riskPips} v={fmt(riskPips, 1)} />
            <Row k={l.rewardPips} v={fmt(rewardPips, 1)} />
            <Row k={l.ratio} v={`1 : ${fmt(rr)}`} big />
            <Row k={l.breakeven} v={`${fmt(be, 1)}%`} />
            {!Number.isNaN(exp) && <Row k={l.expectancy} v={`${exp >= 0 ? "+" : ""}${fmt(exp)} R`} />}
          </>
        ) : (
          <p className="text-muted">{l.invalidLevels}</p>
        )}
      </Result>
    </div>
  );
}

function Compound({ l }: { l: L }) {
  const [start, setStart] = useState("1000");
  const [ret, setRet] = useState("3");
  const [months, setMonths] = useState("12");
  const [dep, setDep] = useState("0");
  const s = parseFloat(start), r = parseFloat(ret) / 100, m = Math.floor(parseFloat(months)), d = parseFloat(dep) || 0;
  const ok = s >= 0 && !Number.isNaN(r) && m > 0 && m <= 600;
  let bal = s;
  const rows: { month: number; balance: number }[] = [];
  if (ok) {
    for (let i = 1; i <= m; i++) {
      bal = bal * (1 + r) + d;
      if (i % 12 === 0 || i === m) rows.push({ month: i, balance: bal });
    }
  }
  const deposited = ok ? s + d * m : 0;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={l.start} value={start} set={setStart} />
        <Field label={l.ret} value={ret} set={setRet} />
        <Field label={l.months} value={months} set={setMonths} step="1" />
        <Field label={l.deposit} value={dep} set={setDep} />
      </div>
      <Result>
        {ok ? (
          <>
            <Row k={l.final} v={fmt(bal)} big />
            <Row k={l.deposited} v={fmt(deposited)} />
            <Row k={l.gain} v={fmt(bal - deposited)} />
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-muted">
                  <tr><th className="py-1 pr-4">{l.month}</th><th className="py-1">{l.balance}</th></tr>
                </thead>
                <tbody>
                  {rows.map((x) => (
                    <tr key={x.month}><td className="py-1 pr-4">{x.month}</td><td className="py-1">{fmt(x.balance)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className="text-muted">{l.invalid}</p>
        )}
      </Result>
      <p className="text-xs text-muted">{l.warning}</p>
    </div>
  );
}

function Drawdown({ l }: { l: L }) {
  const [dd, setDd] = useState("20");
  const d = parseFloat(dd) / 100;
  const ok = d > 0 && d < 1;
  const need = (x: number) => (1 / (1 - x) - 1) * 100;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={l.loss} value={dd} set={setDd} />
      </div>
      <Result>
        {ok ? <Row k={l.needed} v={`+${fmt(need(d), 1)}%`} big /> : <p className="text-muted">{l.invalidPct}</p>}
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-muted">
              <tr><th className="py-1 pr-4">{l.tableLoss}</th><th className="py-1">{l.tableGain}</th></tr>
            </thead>
            <tbody>
              {[5, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((x) => (
                <tr key={x}><td className="py-1 pr-4">-{x}%</td><td className="py-1">+{fmt(need(x / 100), 1)}%</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Result>
    </div>
  );
}

export default function ToolCalculator({ toolKey, labels }: { toolKey: ToolKey; labels: L }) {
  switch (toolKey) {
    case "position-size": return <PositionSize l={labels} />;
    case "pip-value": return <PipValue l={labels} />;
    case "margin": return <Margin l={labels} />;
    case "risk-reward": return <RiskReward l={labels} />;
    case "compound": return <Compound l={labels} />;
    case "drawdown": return <Drawdown l={labels} />;
  }
}
