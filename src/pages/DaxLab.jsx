import { useMemo, useState } from 'react'
import { BookOpenCheck, FlaskConical, Lightbulb, ShieldCheck } from 'lucide-react'
import { daxMeasures, daxExport, contentTypes, labs, factFinanzas, exportaciones } from '../data/projectData.js'
import { Card, SectionTitle, Badge, fmt } from '../components/ui.jsx'
import CodeBlock from '../components/CodeBlock.jsx'

const typeTone = { 'Verificado en Microsoft Learn': 'emerald', 'Propuesta metodológica': 'blue', 'Ejemplo ilustrativo': 'amber' }
const typeIcon = { 'Verificado en Microsoft Learn': ShieldCheck, 'Propuesta metodológica': BookOpenCheck, 'Ejemplo ilustrativo': Lightbulb }
const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

// Cálculos que reproducen lo que hace cada medida DAX
function ingresosDe(anio, hastaMes = 12) {
  return factFinanzas
    .filter((r) => r.tipo_rubro === 'Ingreso' && r.anio === anio && r.mes <= hastaMes)
    .reduce((a, r) => a + r.valor_millones_cop, 0)
}
function simFinanzas(sim, anio, mes) {
  const act = ingresosDe(anio)
  const ant = anio > 2022 ? ingresosDe(anio - 1) : null
  switch (sim) {
    case 'ingresos': return { v: fmt(act), u: 'millones COP', note: `Suma de ingresos de ${anio}` }
    case 'promedio': return { v: fmt(act / 12, 1), u: 'millones COP / mes', note: `${fmt(act)} ÷ 12 meses` }
    case 'var': return ant == null ? { v: 'BLANK', u: '', note: 'No existe año anterior en el modelo' } : { v: (act - ant >= 0 ? '+' : '') + fmt(act - ant), u: 'millones COP', note: `${fmt(act)} − ${fmt(ant)}` }
    case 'varpct': return ant == null ? { v: 'BLANK', u: '', note: 'No existe año anterior en el modelo' } : { v: ((act - ant) / ant * 100).toFixed(1) + '%', u: '', note: `(${fmt(act)} − ${fmt(ant)}) ÷ ${fmt(ant)}` }
    case 'ytd': return { v: fmt(ingresosDe(anio, mes)), u: 'millones COP', note: `Acumulado enero–${meses[mes - 1]} ${anio}` }
    default: return { v: '—', u: '', note: '' }
  }
}
function simExport(sim, anio) {
  const r = exportaciones.find((x) => x.anio === anio)
  const p = exportaciones.find((x) => x.anio === anio - 1)
  switch (sim) {
    case 'total': return { v: fmt(r.total), u: 'USD millones', note: 'Bienes + servicios' }
    case 'nme': return { v: fmt(r.nme), u: 'USD millones', note: 'Bienes no minero-energéticos' }
    case 'servicios': return { v: fmt(r.servicios), u: 'USD millones', note: 'Servicios' }
    case 'pct': return { v: r.pctNmeServ.toFixed(1) + '%', u: '', note: `(${fmt(r.nme)} + ${fmt(r.servicios)}) ÷ ${fmt(r.total)}` }
    case 'var': return p ? { v: (((r.total - p.total) / p.total) * 100).toFixed(1) + '%', u: '', note: `vs. ${anio - 1}` } : { v: 'BLANK', u: '', note: 'Sin año anterior' }
    default: return { v: '—', u: '', note: '' }
  }
}

function MeasureCard({ m, kind }) {
  const [anio, setAnio] = useState(kind === 'fin' ? 2025 : 2021)
  const [mes, setMes] = useState(6)
  const years = kind === 'fin' ? [2022, 2023, 2024, 2025] : exportaciones.map((x) => x.anio)
  const res = useMemo(() => (kind === 'fin' ? simFinanzas(m.sim, anio, mes) : simExport(m.sim, anio)), [m.sim, anio, mes, kind])
  const Icon = typeIcon[m.type]
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        {m.id && <span className="font-mono text-xs font-bold text-brand-700 bg-brand-50 px-2 py-1 rounded">{m.id}</span>}
        <h3 className="font-bold text-brand-900">{m.name}</h3>
        <Badge tone={typeTone[m.type]}>{m.type}</Badge>
      </div>
      <p className="text-sm text-slate-600 mt-2">{m.desc}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {m.tables.map((t) => <span key={t} className="font-mono text-[11px] bg-slate-100 text-slate-600 px-2 py-1 rounded">{t}</span>)}
      </div>
      <div className="mt-4 grid lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 min-w-0"><CodeBlock code={m.code} /></div>
        <div className="lg:col-span-2 rounded-xl bg-brand-50 p-4 flex flex-col">
          <p className="text-xs font-semibold text-brand-700 flex items-center gap-1.5"><Icon size={14} /> Simulación del resultado</p>
          <div className="mt-2 flex flex-wrap gap-2 text-sm">
            <select aria-label="Año" value={anio} onChange={(e) => setAnio(+e.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5">
              {years.map((y) => <option key={y}>{y}</option>)}
            </select>
            {m.sim === 'ytd' && (
              <select aria-label="Mes" value={mes} onChange={(e) => setMes(+e.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5">
                {meses.map((x, i) => <option key={x} value={i + 1}>{x}</option>)}
              </select>
            )}
          </div>
          <p className="mt-4 text-3xl font-extrabold text-brand-900 tabular-nums">{res.v}</p>
          <p className="text-xs text-slate-500">{res.u}</p>
          <p className="mt-auto pt-3 text-xs text-slate-600 font-mono">{res.note}</p>
        </div>
      </div>
    </Card>
  )
}

export default function DaxLab() {
  const [tab, setTab] = useState('fin')
  return (
    <div className="max-w-6xl mx-auto px-4 pt-12">
      <SectionTitle eyebrow="Librería DAX & guía metodológica" title="DAX Lab">
        Explora las medidas reales del proyecto: copia la fórmula, revisa las columnas involucradas y simula el resultado al cambiar el contexto de filtro.
      </SectionTitle>

      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {contentTypes.map((t) => {
          const Icon = typeIcon[t.name]
          return (
            <Card key={t.name} className="p-5">
              <span className="inline-flex items-center gap-2"><Icon size={18} className="text-brand-500" /><Badge tone={typeTone[t.name]}>{t.name}</Badge></span>
              <p className="mt-3 text-sm text-slate-600">{t.desc}</p>
            </Card>
          )
        })}
      </div>

      <div className="flex gap-1 border-b border-slate-200 mb-6" role="tablist">
        {[['fin', 'Medidas de Ingresos (finanzas)'], ['exp', 'Fichas DAX-R01 a R05 (exportaciones)'], ['labs', 'Laboratorios (Corte 3)']].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`px-4 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 -mb-px ${tab === k ? 'border-brand-500 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'fin' && (
        <div className="space-y-5">
          <p className="text-sm text-slate-600">Modelo de prueba: <span className="font-mono">fact_finanzas_publicas</span> (datos sintéticos) + <span className="font-mono">dim_calendario</span> + <span className="font-mono">dim_rubro</span>.</p>
          {daxMeasures.map((m) => <MeasureCard key={m.id} m={m} kind="fin" />)}
        </div>
      )}
      {tab === 'exp' && (
        <div className="space-y-5">
          <p className="text-sm text-slate-600">Modelo: <span className="font-mono">fact_exportaciones</span> (MinCIT, datos de muestra). Las fórmulas son una propuesta inicial a contrastar con las fichas finales de la guía.</p>
          {daxExport.map((m) => <MeasureCard key={m.id} m={m} kind="exp" />)}
        </div>
      )}
      {tab === 'labs' && (
        <div className="grid md:grid-cols-3 gap-5">
          {labs.map((l) => (
            <Card key={l.n} className="p-6">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-brand-700 text-white grid place-items-center font-bold">{l.n}</span>
                <Badge tone={l.status === 'En curso' ? 'amber' : 'slate'}>{l.status}</Badge>
              </div>
              <h3 className="mt-4 font-bold text-brand-900 flex items-center gap-2"><FlaskConical size={18} className="text-amber-pbi" />{l.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{l.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{l.skills.map((s) => <Badge key={s} tone="blue">{s}</Badge>)}</div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
