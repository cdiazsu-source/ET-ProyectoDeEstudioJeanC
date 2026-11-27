import { useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { ArrowLeft, ArrowRight, Database, ExternalLink, Table2, Ship, Users, Landmark, FlaskConical } from 'lucide-react'

const Icons = { Ship, Users, Landmark, FlaskConical }
import { entities, exportaciones, daneSerie, banrepSerie, factFinanzas } from '../data/projectData.js'
import { Card, SectionTitle, Badge, Kpi, fmt } from '../components/ui.jsx'

export default function Entidades() {
  const { id } = useParams()
  if (!id) return <Gallery />
  const e = entities.find((x) => x.id === id)
  if (!e) return <Navigate to="/entidades" replace />
  return <Detail e={e} />
}

function Gallery() {
  return (
    <section className="max-w-6xl mx-auto px-4 pt-12">
      <SectionTitle eyebrow="Explorador" title="Entidades fuente de datos">
        Selecciona una entidad para ver su ficha técnica, el modelo estrella propuesto, un dashboard interactivo y una vista previa de la tabla.
      </SectionTitle>
      <div className="grid md:grid-cols-2 gap-5">
        {entities.map((e, i) => {
          const Icon = Icons[e.icon] || Database
          return (
            <motion.div key={e.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <Link to={`/entidades/${e.id}`} className="group block h-full">
                <Card className="p-6 h-full transition hover:shadow-lg hover:-translate-y-0.5">
                  <div className="flex items-start justify-between">
                    <span className="w-12 h-12 rounded-xl grid place-items-center text-white" style={{ background: e.color }}><Icon size={24} /></span>
                    <Badge tone={e.id === 'sintetico' ? 'amber' : e.id === 'mincit' ? 'emerald' : 'blue'}>{e.tag}</Badge>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-brand-900">{e.name}</h3>
                  <p className="mt-1 text-slate-600 text-sm leading-relaxed">{e.tagline}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500">
                    <div><dt className="font-semibold text-slate-700">Vigencia</dt><dd>{e.vigencia}</dd></div>
                    <div><dt className="font-semibold text-slate-700">Frecuencia</dt><dd>{e.frecuencia}</dd></div>
                  </dl>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 group-hover:gap-2.5 transition-all">
                    Abrir panel <ArrowRight size={16} />
                  </span>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

function Detail({ e }) {
  const [tab, setTab] = useState('dashboard')
  const tabs = [
    ['ficha', 'Ficha técnica'],
    ['dashboard', 'Dashboard'],
    ['tabla', 'Inspector de tabla'],
  ]
  return (
    <section className="max-w-6xl mx-auto px-4 pt-8">
      <Link to="/entidades" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand-700 mb-4">
        <ArrowLeft size={16} /> Todas las entidades
      </Link>
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-2xl md:text-3xl font-bold text-brand-900">{e.name}</h1>
        <Badge tone={e.id === 'mincit' ? 'emerald' : 'blue'}>{e.tag}</Badge>
      </div>
      <p className="text-slate-600 max-w-3xl">{e.description}</p>

      <div className="mt-6 flex gap-1 border-b border-slate-200 overflow-x-auto" role="tablist">
        {tabs.map(([k, l]) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`px-4 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 -mb-px transition ${
              tab === k ? 'border-brand-500 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tab === 'ficha' && <Ficha e={e} />}
        {tab === 'dashboard' && <Dashboard e={e} />}
        {tab === 'tabla' && <Inspector e={e} />}
      </div>
    </section>
  )
}

function Ficha({ e }) {
  const rows = [
    ['Vigencia', e.vigencia],
    ['Calidad del dato', e.calidad],
    ['Frecuencia', e.frecuencia],
    ['Fuente', e.fuente],
  ]
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="p-6">
        <h3 className="font-bold text-brand-900 mb-4">Ficha técnica del dataset</h3>
        <dl className="divide-y divide-slate-100 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="py-3 grid grid-cols-3 gap-3">
              <dt className="font-semibold text-slate-700">{k}</dt>
              <dd className="col-span-2 text-slate-600 break-words">
                {k === 'Fuente' && v.startsWith('http') ? (
                  <a className="text-brand-500 inline-flex items-center gap-1 hover:underline" href={v} target="_blank" rel="noreferrer">{v} <ExternalLink size={13} /></a>
                ) : v}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card className="p-6">
        <h3 className="font-bold text-brand-900 mb-4">Modelo estrella propuesto</h3>
        <div className="space-y-3 text-sm">
          <div className="rounded-xl bg-brand-700 text-white p-4">
            <p className="font-mono font-semibold">{e.model.fact}</p>
            <p className="text-blue-100 text-xs mt-1 font-mono">{e.model.factCols.join(' · ')}</p>
            <p className="text-[11px] mt-2 uppercase tracking-wider text-amber-300">Tabla de hechos</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {e.model.dims.map((d) => (
              <div key={d.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="font-mono font-semibold text-brand-700">{d.name}</p>
                <p className="text-xs text-slate-500 mt-1 font-mono">{d.cols.join(', ')}</p>
                <p className="text-[11px] mt-2 uppercase tracking-wider text-slate-400">Dimensión</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}

const ttStyle = { borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }

function Dashboard({ e }) {
  if (e.id === 'mincit') return <MinCITDash />
  if (e.id === 'dane') return <SimpleDash data={daneSerie} lines={[{ k: 'desempleo', n: 'Desempleo (%)', c: '#1D63ED' }, { k: 'ipc', n: 'IPC variación anual (%)', c: '#F59E0B' }]} note="Valores de muestra aproximados con fines ilustrativos." />
  if (e.id === 'banrep') return <SimpleDash data={banrepSerie} lines={[{ k: 'tasa', n: 'Tasa de política (%)', c: '#0891B2' }]} bar={{ k: 'trm', n: 'TRM promedio (COP)', c: '#1D63ED' }} note="Valores de muestra aproximados con fines ilustrativos." />
  return <SinteticoDash />
}

function MinCITDash() {
  const [range, setRange] = useState([2000, 2021])
  const [series, setSeries] = useState({ bienes: true, nme: true, servicios: true })
  const [view, setView] = useState('lineas')
  const data = useMemo(() => exportaciones.filter((d) => d.anio >= range[0] && d.anio <= range[1]), [range])
  const last = data[data.length - 1]
  const prev = data[data.length - 2]
  const d = (k) => (prev && prev[k] ? ((last[k] - prev[k]) / prev[k]) * 100 : null)
  const cfg = [
    { k: 'bienes', n: 'Bienes totales', c: '#0F3D91' },
    { k: 'nme', n: 'Bienes NME', c: '#1D63ED' },
    { k: 'servicios', n: 'Servicios', c: '#F59E0B' },
  ]
  const years = exportaciones.map((x) => x.anio)
  if (!last) return null
  return (
    <div className="space-y-6">
      <Card className="p-4 grid md:grid-cols-3 gap-4 items-end text-sm">
        <label className="block">
          <span className="font-semibold text-slate-700">Desde</span>
          <select className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" value={range[0]} onChange={(ev) => setRange([Math.min(+ev.target.value, range[1]), range[1]])}>
            {years.map((y) => <option key={y}>{y}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="font-semibold text-slate-700">Hasta</span>
          <select className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" value={range[1]} onChange={(ev) => setRange([range[0], Math.max(+ev.target.value, range[0])])}>
            {years.map((y) => <option key={y}>{y}</option>)}
          </select>
        </label>
        <div>
          <span className="font-semibold text-slate-700">Tipo de exportación</span>
          <div className="mt-1 flex flex-wrap gap-2">
            {cfg.map((s) => (
              <button
                key={s.k}
                onClick={() => setSeries((p) => ({ ...p, [s.k]: !p[s.k] }))}
                aria-pressed={series[s.k]}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${series[s.k] ? 'text-white border-transparent' : 'bg-white text-slate-500 border-slate-300'}`}
                style={series[s.k] ? { background: s.c } : {}}
              >
                {s.n}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Kpi label={`Bienes totales ${last.anio} (USD M)`} value={fmt(last.bienes)} delta={d('bienes')} />
        <Kpi label={`Bienes NME ${last.anio} (USD M)`} value={fmt(last.nme)} delta={d('nme')} />
        <Kpi label={`Servicios ${last.anio} (USD M)`} value={fmt(last.servicios)} delta={d('servicios')} />
        <Kpi label={`% NME + servicios ${last.anio}`} value={fmt(last.pctNmeServ, 1)} suffix="%" delta={d('pctNmeServ')} />
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <h3 className="font-bold text-brand-900">Evolución anual de exportaciones (USD millones)</h3>
          <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
            {[['lineas', 'Líneas'], ['barras', 'Barras apiladas']].map(([k, l]) => (
              <button key={k} onClick={() => setView(k)} className={`px-3 py-1.5 rounded-md ${view === k ? 'bg-white shadow text-brand-700' : 'text-slate-500'}`}>{l}</button>
            ))}
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer>
            {view === 'lineas' ? (
              <LineChart data={data} margin={{ left: 0, right: 12 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="anio" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => fmt(v / 1000) + 'k'} />
                <Tooltip contentStyle={ttStyle} formatter={(v) => fmt(v)} />
                <Legend />
                {cfg.filter((s) => series[s.k]).map((s) => (
                  <Line key={s.k} type="monotone" dataKey={s.k} name={s.n} stroke={s.c} strokeWidth={2.5} dot={false} />
                ))}
              </LineChart>
            ) : (
              <BarChart data={data} margin={{ left: 0, right: 12 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="anio" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => fmt(v / 1000) + 'k'} />
                <Tooltip contentStyle={ttStyle} formatter={(v) => fmt(v)} />
                <Legend />
                {cfg.filter((s) => s.k !== 'bienes' && series[s.k]).map((s) => (
                  <Bar key={s.k} dataKey={s.k} name={s.n} stackId="a" fill={s.c} />
                ))}
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
        {view === 'barras' && <p className="text-xs text-slate-500 mt-2">Barras apiladas: NME + servicios (el total de bienes incluye minero-energéticas y no se apila).</p>}
      </Card>

      <Card className="p-5">
        <h3 className="font-bold text-brand-900 mb-3">% NME + servicios sobre el total exportado</h3>
        <div className="h-56">
          <ResponsiveContainer>
            <AreaChart data={data} margin={{ left: 0, right: 12 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis dataKey="anio" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} unit="%" domain={[0, 100]} />
              <Tooltip contentStyle={ttStyle} formatter={(v) => v + '%'} />
              <Area type="monotone" dataKey="pctNmeServ" name="% NME + servicios" stroke="#1D63ED" fill="#1D63ED" fillOpacity={0.15} strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <p className="text-xs text-slate-500">Datos de muestra aproximados para demostración. Sustituir por el CSV curado del proyecto (MinCIT / datos.gov.co). Total = bienes + servicios.</p>
    </div>
  )
}

function SimpleDash({ data, lines, bar, note }) {
  const last = data[data.length - 1]
  const prev = data[data.length - 2]
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        {[...(bar ? [bar] : []), ...lines].map((s) => (
          <Kpi key={s.k} label={`${s.n} ${last.anio}`} value={fmt(last[s.k], s.k === 'trm' ? 0 : 2)} delta={prev[s.k] ? ((last[s.k] - prev[s.k]) / prev[s.k]) * 100 : null} />
        ))}
      </div>
      <Card className="p-5">
        <div className="h-80">
          <ResponsiveContainer>
            {bar ? (
              <BarChart data={data}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="anio" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={ttStyle} />
                <Legend />
                <Bar dataKey={bar.k} name={bar.n} fill={bar.c} radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={data}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="anio" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={ttStyle} />
                <Legend />
                {lines.map((l) => <Line key={l.k} type="monotone" dataKey={l.k} name={l.n} stroke={l.c} strokeWidth={2.5} />)}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </Card>
      {bar && (
        <Card className="p-5">
          <div className="h-56">
            <ResponsiveContainer>
              <LineChart data={data}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                <XAxis dataKey="anio" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} unit="%" />
                <Tooltip contentStyle={ttStyle} />
                <Line type="monotone" dataKey={lines[0].k} name={lines[0].n} stroke={lines[0].c} strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}
      <p className="text-xs text-slate-500">{note}</p>
    </div>
  )
}

function SinteticoDash() {
  const [anio, setAnio] = useState(2025)
  const monthly = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const rows = factFinanzas.filter((r) => r.anio === anio && r.mes === i + 1)
      return {
        mes: i + 1,
        Ingreso: rows.filter((r) => r.tipo_rubro === 'Ingreso').reduce((a, r) => a + r.valor_millones_cop, 0),
        Gasto: rows.filter((r) => r.tipo_rubro === 'Gasto').reduce((a, r) => a + r.valor_millones_cop, 0),
      }
    })
  }, [anio])
  const ing = monthly.reduce((a, m) => a + m.Ingreso, 0)
  const gas = monthly.reduce((a, m) => a + m.Gasto, 0)
  return (
    <div className="space-y-6">
      <Card className="p-4 text-sm flex items-center gap-3">
        <span className="font-semibold text-slate-700">Año</span>
        {[2022, 2023, 2024, 2025].map((y) => (
          <button key={y} onClick={() => setAnio(y)} className={`px-3 py-1.5 rounded-full font-semibold ${anio === y ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-600'}`}>{y}</button>
        ))}
      </Card>
      <div className="grid sm:grid-cols-3 gap-4">
        <Kpi label="Ingresos (millones COP)" value={fmt(ing)} />
        <Kpi label="Gastos (millones COP)" value={fmt(gas)} />
        <Kpi label="Balance (millones COP)" value={fmt(ing - gas)} />
      </div>
      <Card className="p-5">
        <div className="h-80">
          <ResponsiveContainer>
            <BarChart data={monthly}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={ttStyle} formatter={(v) => fmt(v)} />
              <Legend />
              <Bar dataKey="Ingreso" fill="#1D63ED" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Gasto" fill="#F59E0B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <p className="text-xs text-slate-500">Datos sintéticos generados con semilla fija (reproducibles), equivalentes al enfoque de generar_datos.py.</p>
    </div>
  )
}

function Inspector({ e }) {
  const [q, setQ] = useState('')
  const [page, setPage] = useState(0)
  const { cols, rows } = useMemo(() => {
    if (e.id === 'mincit') return { cols: ['anio', 'bienes', 'nme', 'servicios', 'total', 'pctNmeServ'], rows: exportaciones }
    if (e.id === 'dane') return { cols: ['anio', 'desempleo', 'ipc'], rows: daneSerie }
    if (e.id === 'banrep') return { cols: ['anio', 'trm', 'tasa'], rows: banrepSerie }
    return { cols: ['fecha', 'rubro', 'tipo_rubro', 'valor_millones_cop'], rows: factFinanzas }
  }, [e.id])
  const filtered = rows.filter((r) => !q || cols.some((c) => String(r[c]).toLowerCase().includes(q.toLowerCase())))
  const per = 10
  const pages = Math.max(1, Math.ceil(filtered.length / per))
  const p = Math.min(page, pages - 1)
  const slice = filtered.slice(p * per, p * per + per)
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="font-bold text-brand-900 inline-flex items-center gap-2"><Table2 size={18} /> {filtered.length} filas</h3>
        <input
          value={q}
          onChange={(ev) => { setQ(ev.target.value); setPage(0) }}
          placeholder="Filtrar filas…"
          aria-label="Filtrar filas"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm w-full sm:w-64"
        />
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>{cols.map((c) => <th key={c} className="text-left font-semibold px-4 py-2.5 font-mono text-xs">{c}</th>)}</tr>
          </thead>
          <tbody>
            {slice.map((r, i) => (
              <tr key={i} className="border-t border-slate-100 hover:bg-brand-50/40">
                {cols.map((c) => <td key={c} className="px-4 py-2 tabular-nums">{typeof r[c] === 'number' && c !== 'anio' ? fmt(r[c], r[c] % 1 ? 1 : 0) : r[c]}</td>)}
              </tr>
            ))}
            {!slice.length && <tr><td className="px-4 py-6 text-center text-slate-500" colSpan={cols.length}>Sin resultados</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between mt-4 text-sm">
        <span className="text-slate-500">Página {p + 1} de {pages}</span>
        <div className="flex gap-2">
          <button disabled={p === 0} onClick={() => setPage(p - 1)} className="px-3 py-1.5 rounded-lg border border-slate-300 disabled:opacity-40">Anterior</button>
          <button disabled={p >= pages - 1} onClick={() => setPage(p + 1)} className="px-3 py-1.5 rounded-lg border border-slate-300 disabled:opacity-40">Siguiente</button>
        </div>
      </div>
    </Card>
  )
}
