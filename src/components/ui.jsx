import { TrendingUp, TrendingDown } from 'lucide-react'

export function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="text-xs font-semibold tracking-widest uppercase text-amber-pbi mb-2">{eyebrow}</p>}
      <h2 className="text-2xl md:text-3xl font-bold text-brand-900">{title}</h2>
      {children && <p className="mt-3 text-slate-600 leading-relaxed">{children}</p>}
    </div>
  )
}

export function Card({ className = '', children, ...rest }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function Badge({ children, tone = 'blue' }) {
  const tones = {
    blue: 'bg-brand-50 text-brand-700',
    emerald: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    slate: 'bg-slate-100 text-slate-600',
  }
  return <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${tones[tone]}`}>{children}</span>
}

export function Kpi({ label, value, delta, suffix = '' }) {
  const up = delta != null && delta >= 0
  return (
    <Card className="p-4">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-brand-900 tabular-nums">{value}{suffix}</p>
      {delta != null && (
        <p className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${up ? 'text-emerald-600' : 'text-rose-600'}`}>
          {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {up ? '+' : ''}{delta.toFixed(1)}% vs. año anterior
        </p>
      )}
    </Card>
  )
}

export function ProgressBar({ value, color = '#1D63ED' }) {
  return (
    <div className="h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: color }} />
    </div>
  )
}

export const fmt = (n, d = 0) => Number(n).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d })
