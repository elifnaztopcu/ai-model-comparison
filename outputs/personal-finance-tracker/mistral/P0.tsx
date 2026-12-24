import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer, CartesianGrid,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

// ---------- Types & constants ----------

const CATEGORIES = [
  "Groceries", "Dining", "Transport", "Housing", "Utilities",
  "Shopping", "Health", "Entertainment", "Salary", "Transfer", "Other",
] as const;
type Category = (typeof CATEGORIES)[number];

const CATEGORY_COLORS: Record<Category, string> = {
  Groceries: "#22c55e", Dining: "#f97316", Transport: "#3b82f6",
  Housing: "#a855f7", Utilities: "#eab308", Shopping: "#ec4899",
  Health: "#14b8a6", Entertainment: "#8b5cf6", Salary: "#16a34a",
  Transfer: "#64748b", Other: "#94a3b8",
};

const EXPENSE_CATEGORIES = CATEGORIES.filter((c) => c !== "Salary");

const KEYWORD_RULES: [RegExp, Category][] = [
  [/market|süper|bim|a101|migros|carrefour|grocer|sok\b/i, "Groceries"],
  [/restaurant|cafe|kafé|coffee|yemek|getir|yemeksepeti|döner|pizza|burger/i, "Dining"],
  [/metro|istanbulkart|otobüs|benzin|shell|opa|petrol|uber|taksi|taxi|park/i, "Transport"],
  [/kira|rent|apartment|mortgage|kredi konut/i, "Housing"],
  [/elektrik|su[ _]?fatura|doğalgaz|internet|telekom|türk telekom|vodafone|turkcell|bill/i, "Utilities"],
  [/trendyol|hepsiburada|amazon|n11|shopping|mağaza|store|zara|hm\b/i, "Shopping"],
  [/eczane|pharmacy|hastane|hospital|sağlık|dentist|doktor/i, "Health"],
  [/netflix|spotify|sinema|cinema|concert|steam|game|kitap|book/i, "Entertainment"],
  [/maaş|salary|payroll|ücret/i, "Salary"],
  [/transfer|havale|eft|atm/i, "Transfer"],
];

type Txn = {
  id: string;
  date: string; // yyyy-mm-dd
  description: string;
  amount: number; // positive = income, negative = expense
  category: Category;
};

type Limits = Partial<Record<Category, number>>;

const STORAGE_KEY = "finance-tracker-v1";

function guessCategory(desc: string): Category {
  for (const [re, cat] of KEYWORD_RULES) if (re.test(desc)) return cat;
  return "Other";
}

function monthKey(dateStr: string) {
  return dateStr.slice(0, 7);
}

function fmt(n: number) {
  return new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(Math.abs(n)) + " ₺";
}

// Simple CSV parser handling quotes
function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cur = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQ) {
      if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQ = false;
      else cur += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === "," || ch === ";") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (cur !== "" || row.length) { row.push(cur); rows.push(row); row = []; cur = ""; }
      if (ch === "\r" && text[i + 1] === "\n") i++;
    } else cur += ch;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

function toISODate(s: string): string | null {
  s = s.trim().replace(/\./g, "-").replace(/\//g, "-");
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
  m = s.match(/^(\d{1,2})-(\d{1,2})-(\d{4})/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return null;
}

function toAmount(s: string): number | null {
  s = s.trim().replace(/[^\d,.\-]/g, "");
  if (!s) return null;
  const neg = s.startsWith("-");
  // If both separators: last one is decimal
  if (s.includes(",") && s.includes(".")) {
    if (s.lastIndexOf(",") > s.lastIndexOf(".")) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(/,/g, "");
  } else if (s.includes(",")) {
    const parts = s.split(",");
    s = parts[parts.length - 1].length === 2 ? s.replace(",", ".") : s.replace(/,/g, "");
  }
  const n = parseFloat(s);
  return isNaN(n) ? null : (neg ? -Math.abs(n) : n);
}

function importCSV(text: string): Txn[] {
  const rows = parseCSV(text);
  if (!rows.length) return [];
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const idx = (names: string[]) => header.findIndex((h) => names.some((n) => h.includes(n)));
  let di = idx(["date", "tarih", "işlem tarihi"]);
  let de = idx(["description", "açıklama", "detail", "merchant", "isim"]);
  let ai = idx(["amount", "tutar", "bakiye", "value", "miktar"]);
  let hasHeader = di >= 0 && ai >= 0;
  if (!hasHeader) { di = 0; de = 1; ai = 2; }
  const out: Txn[] = [];
  for (const r of rows.slice(hasHeader ? 1 : 0)) {
    const date = toISODate(r[di] ?? "");
    const amount = toAmount(r[ai] ?? "");
    const desc = (r[de >= 0 ? de : 1] ?? "").trim() || "Transaction";
    if (!date || amount === null) continue;
    out.push({
      id: `${date}-${desc}-${amount}-${Math.random().toString(36).slice(2, 7)}`,
      date, description: desc, amount,
      category: amount > 0 ? (guessCategory(desc) === "Other" ? "Other" : guessCategory(desc)) : guessCategory(desc),
    });
  }
  return out;
}

const SAMPLE_CSV = `Tarih,Açıklama,Tutar
2026-12-01,Maaş,45000.00
2026-12-02,MIGROS Market,1250.50
2026-12-03,Getir Yemek,180.00
2026-12-05,Istanbulkart,200.00
2026-12-06,Trendyol,799.90
2026-12-08,Elektrik faturası,540.25
2026-12-10,Netflix,149.99
2026-12-12,Kafé coffee,95.00
2026-12-14,Eczane,220.00
2026-12-15,Kira,9000.00
2026-12-16,Benzin Shell,1100.00
2026-12-18,BIM Market,640.75
2026-12-20,Restaurant akşam yemeği,480.00
2026-12-22,Vodafone internet,289.00`;

// ---------- App ----------

export default function App() {
  const [txns, setTxns] = useState<Txn[]>([]);
  const [limits, setLimits] = useState<Limits>({});
  const [month, setMonth] = useState<string>(monthKey(new Date().toISOString()));
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [newLimitCat, setNewLimitCat] = useState<Category>("Groceries");
  const [newLimitVal, setNewLimitVal] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d.txns) setTxns(d.txns);
        if (d.limits) setLimits(d.limits);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ txns, limits })); } catch {}
  }, [txns, limits]);

  const months = useMemo(
    () => Array.from(new Set(txns.map((t) => monthKey(t.date)))).sort().reverse(),
    [txns]
  );
  useEffect(() => {
    if (months.length && !months.includes(month)) setMonth(months[0]);
  }, [months]);

  const monthTxns = useMemo(
    () => txns.filter((t) => monthKey(t.date) === month),
    [txns, month]
  );

  const totals = useMemo(() => {
    const income = monthTxns.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
    const expense = monthTxns.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
    return { income, expense, net: income - expense };
  }, [monthTxns]);

  const byCategory = useMemo(() => {
    const m = new Map<Category, number>();
    for (const t of monthTxns) if (t.amount < 0) m.set(t.category, (m.get(t.category) ?? 0) - t.amount);
    return EXPENSE_CATEGORIES.map((c) => ({ name: c, value: m.get(c) ?? 0 }))
      .filter((d) => d.value > 0)
      .sort((a, b) => b.value - a.value);
  }, [monthTxns]);

  const addTxns = (list: Txn[]) => {
    if (!list.length) return;
    setTxns((prev) => {
      const seen = new Set(prev.map((t) => `${t.date}|${t.description}|${t.amount}`));
      return [...prev, ...list.filter((t) => !seen.has(`${t.date}|${t.description}|${t.amount}`))];
    });
    setPasteOpen(false);
    setPasteText("");
  };

  const setCategory = (id: string, cat: Category) =>
    setTxns((prev) => prev.map((t) => (t.id === id ? { ...t, category: cat } : t)));

  const deleteTxn = (id: string) => setTxns((prev) => prev.filter((t) => t.id !== id));

  const saveLimit = () => {
    const v = parseFloat(newLimitVal);
    if (isNaN(v) || v <= 0) return;
    setLimits((prev) => ({ ...prev, [newLimitCat]: v }));
    setNewLimitVal("");
  };

  const limitTotal = Object.values(limits).reduce((s, v) => s + (v ?? 0), 0);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => addTxns(importCSV(String(reader.result ?? "")));
    reader.readAsText(f, "utf-8");
    e.target.value = "";
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">💰 Finance Tracker</h1>
          <p className="text-sm text-slate-500">Import your bank statement, categorize expenses, track limits.</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={month} onValueChange={setMonth}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              {months.length === 0 && <SelectItem value={month}>No data</SelectItem>}
              {months.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
            </SelectContent>
          </Select>
          <input ref={fileRef} type="file" accept=".csv,text/csv,text/plain" className="hidden" onChange={onFile} />
          <Button onClick={() => fileRef.current?.click()}>📄 Import CSV</Button>
          <Button variant="outline" onClick={() => setPasteOpen((v) => !v)}>Paste</Button>
        </div>
      </div>

      {pasteOpen && (
        <Card>
          <CardContent className="pt-6 space-y-3">
            <p className="text-sm text-slate-600">
              Paste your statement rows (CSV: date, description, amount). First row can be a header.
            </p>
            <textarea
              className="w-full h-32 p-3 border rounded-md text-sm font-mono"
              placeholder={SAMPLE_CSV}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
            />
            <div className="flex gap-2">
              <Button onClick={() => addTxns(importCSV(pasteText))}>Import</Button>
              <Button variant="outline" onClick={() => setPasteText(SAMPLE_CSV)}>Use sample data</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {txns.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-slate-500">
            No transactions yet. Import a CSV from your bank or paste rows above to get started.
          </CardContent>
        </Card>
      )}

      {txns.length > 0 && (
        <>
          {/* Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-1"><CardTitle className="text-sm text-slate-500">Income</CardTitle></CardHeader>
              <CardContent><p className="text-2xl font-bold text-green-600">{fmt(totals.income)}</p></CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-1"><CardTitle className="text-sm text-slate-500">Expenses</CardTitle></CardHeader>
              <CardContent><p className="text-2xl font-bold text-red-600">{fmt(totals.expense)}</p></CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-1"><CardTitle className="text-sm text-slate-500">Net balance</CardTitle></CardHeader>
              <CardContent>
                <p className={`text-2xl font-bold ${totals.net >= 0 ? "text-slate-900" : "text-red-600"}`}>
                  {totals.net < 0 ? "-" : ""}{fmt(totals.net)}
                </p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="categories">
            <TabsList>
              <TabsTrigger value="categories">Categories & Limits</TabsTrigger>
              <TabsTrigger value="transactions">Transactions ({monthTxns.length})</TabsTrigger>
            </TabsList>

            {/* Categories & limits */}
            <TabsContent value="categories" className="space-y-4 mt-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Spending by category — {month}</CardTitle>
                </CardHeader>
                <CardContent>
                  {byCategory.length === 0 ? (
                    <p className="text-sm text-slate-500 py-6 text-center">No expenses this month.</p>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-4 items-start">
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={byCategory} dataKey="value" nameKey="name" outerRadius={90} label={
                              (e: any) => `${Math.round((e.percent ?? 0) * 100)}%`
                            }>
                              {byCategory.map((d) => <Cell key={d.name} fill={CATEGORY_COLORS[d.name as Category]} />)}
                            </Pie>
                            <Tooltip formatter={(v: number) => fmt(v)} />
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="space-y-2">
                        {byCategory.map((d) => (
                          <div key={d.name} className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2">
                              <span className="w-3 h-3 rounded-full inline-block" style={{ background: CATEGORY_COLORS[d.name as Category] }} />
                              {d.name}
                            </span>
                            <span className="font-medium">{fmt(d.value)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Limits */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Monthly spending limits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap items-end gap-2">
                    <div className="space-y-1">
                      <Label className="text-xs">Category</Label>
                      <Select value={newLimitCat} onValueChange={(v) => setNewLimitCat(v as Category)}>
                        <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {EXPENSE_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Limit (₺)</Label>
                      <Input type="number" className="w-32" value={newLimitVal} onChange={(e) => setNewLimitVal(e.target.value)} placeholder="1000" />
                    </div>
                    <Button onClick={saveLimit}>Set limit</Button>
                    {limitTotal > 0 && (
                      <Badge variant={totals.expense > limitTotal ? "destructive" : "secondary"} className="mb-0.5">
                        Overall: {fmt(totals.expense)} / {fmt(limitTotal)}
                      </Badge>
                    )}
                  </div>
                  <Separator />
                  {Object.keys(limits).length === 0 ? (
                    <p className="text-sm text-slate-500">No limits set yet. Add one above to track how close you stay to your budget.</p>
                  ) : (
                    <div className="space-y-3">
                      {Object.entries(limits).map(([cat, lim]) => {
                        const spent = byCategory.find((d) => d.name === cat)?.value ?? 0;
                        const pct = Math.min(100, (spent / (lim as number)) * 100);
                        const over = spent > (lim as number);
                        return (
                          <div key={cat} className="space-y-1">
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-medium">{cat}</span>
                              <span className={over ? "text-red-600 font-semibold" : "text-slate-600"}>
                                {fmt(spent)} / {fmt(lim as number)}
                                {over && " ⚠ over limit"}
                              </span>
                            </div>
                            <Progress value={pct} className={over ? "[&>div]:bg-red-500" : ""} />
                            <div className="flex justify-end">
                              <button className="text-xs text-slate-400 hover:text-red-500"
                                onClick={() => setLimits((p) => { const q = { ...p }; delete q[cat as Category]; return q; })}>
                                remove
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Transactions */}
            <TabsContent value="transactions" className="mt-4">
              <Card>
                <CardContent className="pt-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-slate-500 border-b">
                          <th className="py-2 pr-3">Date</th>
                          <th className="py-2 pr-3">Description</th>
                          <th className="py-2 pr-3 text-right">Amount</th>
                          <th className="py-2 pr-3">Category</th>
                          <th className="py-2"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {monthTxns.sort((a, b) => b.date.localeCompare(a.date)).map((t) => (
                          <tr key={t.id} className="border-b last:border-0 hover:bg-slate-50">
                            <td className="py-2 pr-3 whitespace-nowrap text-slate-500">{t.date}</td>
                            <td className="py-2 pr-3">{t.description}</td>
                            <td className={`py-2 pr-3 text-right font-medium whitespace-nowrap ${t.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                              {t.amount > 0 ? "+" : "-"}{fmt(t.amount)}
                            </td>
                            <td className="py-2 pr-3">
                              <Select value={t.category} onValueChange={(v) => setCategory(t.id, v as Category)}>
                                <SelectTrigger className="h-8 w-36 text-xs"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                  {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="py-2 text-right">
                              <button className="text-slate-400 hover:text-red-500" onClick={() => deleteTxn(t.id)}>✕</button>
                            </td>
                          </tr>
                        ))}
                        {monthTxns.length === 0 && (
                          <tr><td colSpan={5} className="py-6 text-center text-slate-500">No transactions in {month}.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-between items-center">
            <p className="text-xs text-slate-400">Data is saved in your browser only. Duplicate imports are skipped automatically.</p>
            <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-600"
              onClick={() => { if (confirm("Delete all transactions and limits?")) { setTxns([]); setLimits({}); } }}>
              Clear all data
            </Button>
          </div>
        </>
      )}
    </div>
  );
}