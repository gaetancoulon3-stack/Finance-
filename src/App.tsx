import { useState, useMemo, useEffect, useRef } from "react";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://yynmbedphvqwnptqnaoe.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJJUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5bm1iZWRwaHZxd25wdHFuYW9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyNjE5MDcsImV4cCI6MjA2MzgzNzkwN30.eyJpc3MiOiJzdXBhYmFzZSJ9";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const MARGIN_RATE = 0.47;
const MONTHS = ["Jan","Fév","Mar","Avr","Mai","Jun","Jul","Aoû","Sep","Oct","Nov","Déc"];
const MONTH_FULL = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
const fmt = (n: number) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n || 0);
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

interface Freelance {
  id: number;
  name: string;
  monthly: number[];
}

interface CardProps {
  label: string;
  value: string;
  sub?: string;
  color?: string;
  icon: string;
}

export default function App() {
const [tab, setTab] = useState("dashboard");
const [revenues, setRevenues] = useState(Array(12).fill(0));
const [target, setTarget] = useState(600000);
const [holding, setHolding] = useState(40000);
const [transport, setTransport] = useState(80000);
const [divers, setDivers] = useState(55000);
const [freelances, setFreelances] = useState<Freelance[]>([
{ id: 1, name: "Julien", monthly: Array(12).fill(0) },
{ id: 2, name: "Sophie", monthly: Array(12).fill(0) },
{ id: 3, name: "Thomas", monthly: Array(12).fill(0) },
{ id: 4, name: "Emma", monthly: Array(12).fill(0) },
{ id: 5, name: "Lucas", monthly: Array(12).fill(0) },
]);
const [saved, setSaved] = useState(false);
const [loading, setLoading] = useState(true);
const saveTimer = useRef<NodeJS.Timeout | null>(null);
const USER_ID = "default_user";
const YEAR = 2024;

useEffect(() => {
const load = async () => {
const { data: fd } = await supabase.from("financial_data").select("*").eq("user_id", USER_ID).eq("year", YEAR).single();
if (fd) { setRevenues(fd.revenues || Array(12).fill(0)); setTarget(fd.target || 600000); setHolding(fd.holding || 40000); setTransport(fd.transport || 80000); setDivers(fd.divers || 55000); }
const { data: fl } = await supabase.from("freelances_data").select("*").eq("user_id", USER_ID).eq("year", YEAR).single();
if (fl && fl.freelances && fl.freelances.length > 0) setFreelances(fl.freelances);
setLoading(false);
};
load();
}, []);

const autoSave = (r: number[], t: number, h: number, tr: number, d: number, f: Freelance[]) => {
if (saveTimer.current) clearTimeout(saveTimer.current);
saveTimer.current = setTimeout(async () => {
await supabase.from("financial_data").upsert({ user_id: USER_ID, year: YEAR, revenues: r, target: t, holding: h, transport: tr, divers: d, updated_at: new Date().toISOString() }, { onConflict: "user_id,year" });
await supabase.from("freelances_data").upsert({ user_id: USER_ID, year: YEAR, freelances: f, updated_at: new Date().toISOString() }, { onConflict: "user_id,year" });
setSaved(true); setTimeout(() => setSaved(false), 2000);
}, 1500);
};

const updateRevenue = (i: number, val: string) => { const n = [...revenues]; n[i] = parseFloat(val) || 0; setRevenues(n); autoSave(n, target, holding, transport, divers, freelances); };
const updateTarget = (val: number) => { setTarget(val); autoSave(revenues, val, holding, transport, divers, freelances); };
const updateHolding = (val: number) => { setHolding(val); autoSave(revenues, target, val, transport, divers, freelances); };
const updateTransport = (val: number) => { setTransport(val); autoSave(revenues, target, holding, val, divers, freelances); };
const updateDivers = (val: number) => { setDivers(val); autoSave(revenues, target, holding, transport, val, freelances); };
const updateFreelanceName = (id: number, name: string) => { const f = freelances.map(x => x.id === id ? { ...x, name } : x); setFreelances(f); autoSave(revenues, target, holding, transport, divers, f); };
const updateFreelanceMonth = (id: number, mi: number, val: string) => { const f = freelances.map(x => { if (x.id !== id) return x; const m = [...x.monthly]; m[mi] = parseFloat(val) || 0; return { ...x, monthly: m }; }); setFreelances(f); autoSave(revenues, target, holding, transport, divers, f); };
const addFreelance = () => { if (freelances.length >= 10) return; const f = [...freelances, { id: Date.now(), name: `Freelance ${freelances.length + 1}`, monthly: Array(12).fill(0) }]; setFreelances(f); autoSave(revenues, target, holding, transport, divers, f); };
const removeFreelance = (id: number) => { const f = freelances.filter(x => x.id !== id); setFreelances(f); autoSave(revenues, target, holding, transport, divers, f); };

const totalCA = revenues.reduce((a, b) => a + b, 0);
const monthsWithData = revenues.filter(v => v > 0).length;
const projection = monthsWithData > 0 ? (totalCA / monthsWithData) * 12 : 0;
const annualMargin = totalCA * MARGIN_RATE;
const freelanceTotalMonthly = MONTHS.map((_, mi) => freelances.reduce((s, f) => s + (f.monthly[mi] || 0), 0));
const freelanceTotalAnnual = freelanceTotalMonthly.reduce((a, b) => a + b, 0);
const freelanceBudgetMax = Math.max(0, annualMargin - holding - transport - divers);
const monthlyResults = revenues.map((ca, i) => ca - holding/12 - transport/12 - divers/12 - freelanceTotalMonthly[i]);
const annualResult = totalCA - holding - transport - divers - freelanceTotalAnnual;
const budgetUsedPct = freelanceBudgetMax > 0 ? (freelanceTotalAnnual / freelanceBudgetMax) * 100 : 0;
const budgetStatus = budgetUsedPct >= 100 ? "red" : budgetUsedPct >= 80 ? "orange" : "green";
const progressPct = target > 0 ? clamp((totalCA / target) * 100, 0, 100) : 0;

const exportCSV = () => {
const rows = [["Mois","CA HT","Freelances","Résultat"]];
MONTH_FULL.forEach((m, i) => rows.push([m, revenues[i].toString(), freelanceTotalMonthly[i].toString(), monthlyResults[i].toString()]));
rows.push(["TOTAL", totalCA.toString(), freelanceTotalAnnual.toString(), annualResult.toString()]);
const csv = rows.map(r => r.join(";")).join("\n");
const blob = new Blob(["\uFEFF"+csv], { type: "text/csv" });
const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "finances.csv"; a.click();
};

const Card = ({ label, value, sub, color, icon }: CardProps) => (
<div style={{ background: "white", borderRadius: 16, padding: "20px 24px", boxShadow: "0 2px 12px rgba(14,165,233,0.08)", border: "1px solid #e0f2fe" }}>
<div style={{ fontSize: 12, color: "#64748b", fontWeight: 600, marginBottom: 6 }}>{icon} {label}</div>
<div style={{ fontSize: 22, fontWeight: 800, color: color || "#0f172a" }}>{value}</div>
{sub && <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>{sub}</div>}
</div>
);

const tabs = [{ id: "dashboard", label: "📊 Tableau de bord" }, { id: "revenue", label: "💰 CA Mensuel" }, { id: "freelances", label: "👥 Freelances" }, { id: "charges", label: "🏢 Charges" }];

if (loading) return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", fontSize: 18, color: "#0ea5e9" }}>⏳ Chargement...</div>;

return (
<div style={{ fontFamily: "system-ui, sans-serif", background: "#f0f9ff", minHeight: "100vh" }}>
<div style={{ background: "linear-gradient(90deg, #0ea5e9, #14b8a6)", padding: "0 24px" }}>
<div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
<div style={{ color: "white", fontWeight: 800, fontSize: 20 }}>🚚 TransportFinance</div>
<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
{saved && <span style={{ color: "white", fontSize: 13, background: "rgba(255,255,255,0.2)", padding: "4px 12px", borderRadius: 20 }}>✅ Sauvegardé</span>}
<button onClick={exportCSV} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "white", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>⬇️ Export CSV</button>
</div>
</div>
</div>
<div style={{ background: "white", borderBottom: "1px solid #e0f2fe" }}>
<div style={{ maxWidth: 1100, margin: "0 auto", display: "flex" }}>
{tabs.map(t => <button key={t.id} onClick={() => setTab(t.id)} style={{ border: "none", background: "none", padding: "14px 20px", cursor: "pointer", fontWeight: tab === t.id ? 700 : 500, color: tab === t.id ? "#0ea5e9" : "#64748b", borderBottom: tab === t.id ? "3px solid #0ea5e9" : "3px solid transparent", fontSize: 13 }}>{t.label}</button>)}
</div>
</div>
<div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 16px" }}>
{tab === "dashboard" && (
<div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
<Card label="CA Annuel" value={fmt(totalCA)} sub={`Objectif : ${fmt(target)}`} icon="📊" />
<Card label="Marge estimée" value={fmt(annualMargin)} sub="47% du CA" color="#0ea5e9" icon="📉" />
<Card label="Budget Freelance Max" value={fmt(freelanceBudgetMax)} color="#14b8a6" icon="🧮" />
<Card label="Freelances utilisé" value={fmt(freelanceTotalAnnual)} sub={`${budgetUsedPct.toFixed(1)}%`} color={budgetStatus === "red" ? "#dc2626" : budgetStatus === "orange" ? "#ea580c" : "#16a34a"} icon="👥" />
<Card label="Holding" value={fmt(holding)} icon="🏢" />
<Card label="Transport" value={fmt(transport)} icon="🚛" />
<Card label="Divers" value={fmt(divers)} icon="📦" />
<Card label="Résultat Annuel" value={fmt(annualResult)} color={annualResult >= 0 ? "#16a34a" : "#dc2626"} icon="💹" />
</div>
<div style={{ background: "white", borderRadius: 16, padding: "20px 24px", border: `2px solid ${budgetStatus === "red" ? "#fecaca" : budgetStatus === "orange" ? "#fed7aa" : "#bbf7d0"}` }}>
<div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>🔔 Alerte Budget Freelances</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 16 }}>
<div style={{ textAlign: "center" }}><div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>BUDGET MAX</div><div style={{ fontSize: 22, fontWeight: 800, color: "#14b8a6" }}>{fmt(freelanceBudgetMax)}</div></div>
<div style={{ textAlign: "center" }}><div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>UTILISÉ</div><div style={{ fontSize: 22, fontWeight: 800, color: budgetStatus === "red" ? "#dc2626" : "#16a34a" }}>{fmt(freelanceTotalAnnual)}</div></div>
<div style={{ textAlign: "center" }}><div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>ÉCART</div><div style={{ fontSize: 22, fontWeight: 800, color: freelanceBudgetMax - freelanceTotalAnnual >= 0 ? "#16a34a" : "#dc2626" }}>{fmt(freelanceBudgetMax - freelanceTotalAnnual)}</div></div>
</div>
<div style={{ background: "#f1f5f9", borderRadius: 99, height: 12 }}>
<div style={{ height: "100%", borderRadius: 99, width: `${clamp(budgetUsedPct, 0, 100)}%`, background: budgetStatus === "red" ? "#dc2626" : budgetStatus === "orange" ? "#ea580c" : "#14b8a6" }} />
</div>
</div>
<div style={{ background: "white", borderRadius: 16, padding: "20px 24px", border: "1px solid #e0f2fe" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
<div style={{ fontWeight: 700, fontSize: 16 }}>🎯 Objectif annuel</div>
<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
<input type="number" value={target} onChange={e => updateTarget(parseFloat(e.target.value)||0)} style={{ width: 120, border: "1px solid #bae6fd", borderRadius: 8, padding: "4px 10px", fontSize: 14, fontWeight: 700, color: "#0ea5e9", textAlign: "right" }} />
<span>€</span>
</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px,1fr))", gap: 12, marginBottom: 16 }}>
<div style={{ background: "#f0f9ff", borderRadius: 10, padding: "12px", textAlign: "center" }}><div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>RÉALISÉ</div><div style={{ fontSize: 18, fontWeight: 800, color: "#0ea5e9" }}>{fmt(totalCA)}</div></div>
<div style={{ background: "#f0fdfa", borderRadius: 10, padding: "12px", textAlign: "center" }}><div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>RESTANT</div><div style={{ fontSize: 18, fontWeight: 800, color: "#14b8a6" }}>{fmt(Math.max(0, target - totalCA))}</div></div>
<div style={{ background: "#fefce8", borderRadius: 10, padding: "12px", textAlign: "center" }}><div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>PROJECTION</div><div style={{ fontSize: 18, fontWeight: 800, color: "#ca8a04" }}>{fmt(projection)}</div></div>
<div style={{ background: "#f0fdf4", borderRadius: 10, padding: "12px", textAlign: "center" }}><div style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>AVANCEMENT</div><div style={{ fontSize: 18, fontWeight: 800, color: "#16a34a" }}>{progressPct.toFixed(1)}%</div></div>
</div>
<div style={{ background: "#f1f5f9", borderRadius: 99, height: 14 }}>
<div style={{ height: "100%", borderRadius: 99, width: `${progressPct}%`, background: "linear-gradient(90deg, #0ea5e9, #14b8a6)" }} />
</div>
</div>
</div>
)}
{tab === "revenue" && (
<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
<h2 style={{ margin: 0, fontWeight: 800 }}>💰 CA Mensuel</h2>
<div style={{ background: "#0ea5e9", color: "white", borderRadius: 10, padding: "8px 16px", fontWeight: 700 }}>Total : {fmt(totalCA)}</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px,1fr))", gap: 12 }}>
{MONTH_FULL.map((month, i) => (
<div key={i} style={{ background: "white", borderRadius: 14, padding: "16px", border: revenues[i] > 0 ? "2px solid #bae6fd" : "2px solid #f1f5f9" }}>
<div style={{ fontWeight: 700, marginBottom: 10 }}>{month}</div>
<div style={{ display: "flex", alignItems: "center", gap: 6 }}>
<input type="number" value={revenues[i] || ""} onChange={e => updateRevenue(i, e.target.value)} placeholder="0" style={{ flex: 1, border: "1px solid #bae6fd", borderRadius: 8, padding: "7px 10px", fontSize: 15, fontWeight: 700, color: "#0ea5e9", textAlign: "right", outline: "none" }} />
<span style={{ color: "#64748b" }}>€</span>
</div>
{revenues[i] > 0 && <div style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>Marge : <strong style={{ color: "#14b8a6" }}>{fmt(revenues[i] * MARGIN_RATE)}</strong> — Résultat : <strong style={{ color: monthlyResults[i] >= 0 ? "#16a34a" : "#dc2626" }}>{fmt(monthlyResults[i])}</strong></div>}
</div>
))}
</div>
</div>
)}
{tab === "freelances" && (
<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
<h2 style={{ margin: 0, fontWeight: 800 }}>👥 Freelances</h2>
<div style={{ display: "flex", gap: 10 }}>
<div style={{ background: budgetStatus === "red" ? "#fee2e2" : "#dcfce7", borderRadius: 10, padding: "8px 16px", fontWeight: 700, fontSize: 13, color: budgetStatus === "red" ? "#dc2626" : "#16a34a" }}>{fmt(freelanceTotalAnnual)} / {fmt(freelanceBudgetMax)}</div>
{freelances.length < 10 && <button onClick={addFreelance} style={{ background: "#0ea5e9", color: "white", border: "none", borderRadius: 10, padding: "8px 16px", cursor: "pointer", fontWeight: 700 }}>+ Ajouter</button>}
</div>
</div>
{freelances.map((f, fi) => {
const annual = f.monthly.reduce((a, b) => a + b, 0);
const colors = ["#0ea5e9","#06b6d4","#14b8a6","#10b981","#3b82f6","#8b5cf6","#f59e0b","#ef4444","#ec4899","#84cc16"];
return (
<div key={f.id} style={{ background: "white", borderRadius: 16, padding: "18px 20px", border: "1px solid #e0f2fe" }}>
<div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
<div style={{ width: 36, height: 36, borderRadius: "50%", background: colors[fi % 10], display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800 }}>{f.name.charAt(0)}</div>
<input value={f.name} onChange={e => updateFreelanceName(f.id, e.target.value)} style={{ flex: 1, border: "none", borderBottom: "2px solid #e0f2fe", background: "none", fontSize: 16, fontWeight: 700, outline: "none", padding: "2px 4px" }} />
<strong style={{ color: "#0ea5e9" }}>{fmt(annual)}/an</strong>
<button onClick={() => removeFreelance(f.id)} style={{ border: "none", background: "#fee2e2", color: "#dc2626", borderRadius: 8, width: 28, height: 28, cursor: "pointer" }}>×</button>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6 }}>
{MONTHS.map((m, mi) => (
<div key={mi} style={{ textAlign: "center" }}>
<div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600, marginBottom: 2 }}>{m}</div>
<input type="number" value={f.monthly[mi] || ""} onChange={e => updateFreelanceMonth(f.id, mi, e.target.value)} placeholder="0" style={{ width: "100%", border: "1px solid #e0f2fe", borderRadius: 6, padding: "4px 2px", fontSize: 11, textAlign: "center", boxSizing: "border-box", outline: "none" }} />
</div>
))}
</div>
</div>
);
})}
</div>
)}
{tab === "charges" && (
<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
<h2 style={{ margin: 0, fontWeight: 800 }}>🏢 Charges Fixes</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px,1fr))", gap: 16 }}>
{[{ label: "🏢 Holding", val: holding, set: updateHolding, color: "#0ea5e9" }, { label: "🚛 Transport", val: transport, set: updateTransport, color: "#06b6d4" }, { label: "📦 Divers", val: divers, set: updateDivers, color: "#14b8a6" }].map(({ label, val, set, color }) => (
<div key={label} style={{ background: "white", borderRadius: 16, padding: "20px 24px", border: "1px solid #e0f2fe" }}>
<div style={{ fontWeight: 700, marginBottom: 12 }}>{label}</div>
<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
<input type="number" value={val} onChange={e => set(parseFloat(e.target.value)||0)} style={{ flex: 1, border: `2px solid ${color}40`, borderRadius: 10, padding: "10px", fontSize: 20, fontWeight: 800, color, textAlign: "right", outline: "none" }} />
<span>€/an</span>
</div>
<div style={{ marginTop: 8, fontSize: 12, color: "#94a3b8" }}>Mensuel : <strong style={{ color }}>{fmt(val/12)}</strong></div>
</div>
))}
</div>
<div style={{ background: "#f0f9ff", borderRadius: 14, padding: "20px", border: "1px solid #bae6fd" }}>
<div style={{ fontWeight: 700, marginBottom: 10 }}>🧮 Calcul Budget Freelance</div>
<div style={{ fontFamily: "monospace", fontSize: 14, lineHeight: 2 }}>
<div>Marge = {fmt(totalCA)} × 47% = <strong style={{ color: "#14b8a6" }}>{fmt(annualMargin)}</strong></div>
<div>Budget Max = {fmt(annualMargin)} − {fmt(holding)} − {fmt(transport)} − {fmt(divers)}</div>
<div style={{ fontSize: 18, fontWeight: 800, color: "#14b8a6" }}>= {fmt(freelanceBudgetMax)}</div>
</div>
</div>
</div>
)}
</div>
<div style={{ textAlign: "center", padding: "20px", color: "#94a3b8", fontSize: 12 }}>TransportFinance © 2024 — Sauvegarde automatique Supabase</div>
</div>
);
}