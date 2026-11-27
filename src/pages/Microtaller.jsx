import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Send } from 'lucide-react'
import { microtaller } from '../data/projectData.js'
import { Card, SectionTitle, Badge } from '../components/ui.jsx'

export default function Microtaller() {
  const [form, setForm] = useState({ nombre: '', rol: 'Estudiante', fuente: '', url: '', motivo: '' })
  const [sent, setSent] = useState([])
  const [ok, setOk] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    // Simulado en frontend: no se envía a ningún servidor
    setSent((s) => [{ ...form, id: Date.now() }, ...s])
    setForm({ nombre: '', rol: 'Estudiante', fuente: '', url: '', motivo: '' })
    setOk(true)
    setTimeout(() => setOk(false), 3000)
  }
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const input = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white'

  return (
    <div className="max-w-6xl mx-auto px-4 pt-12">
      <SectionTitle eyebrow="Microtaller y comunidad" title={`“${microtaller.title}”`}>
        <Badge tone="amber">{microtaller.status}</Badge>
      </SectionTitle>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {microtaller.modules.map((m, i) => (
          <Card key={m.t} className="p-5">
            <span className="w-8 h-8 rounded-lg bg-brand-700 text-white grid place-items-center text-sm font-bold">{i + 1}</span>
            <h3 className="mt-3 font-bold text-brand-900">{m.t}</h3>
            <p className="mt-1 text-sm text-slate-600">{m.d}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-10">
        <Card className="p-6">
          <h3 className="font-bold text-brand-900 flex items-center gap-2 mb-4"><AlertTriangle size={18} className="text-amber-pbi" /> Dificultades identificadas</h3>
          <ul className="space-y-3 text-sm text-slate-600">
            {microtaller.difficulties.map((d) => (
              <li key={d} className="flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-pbi shrink-0" />{d}</li>
            ))}
          </ul>
        </Card>

        <Card className="p-6">
          <h3 className="font-bold text-brand-900 mb-1">Sugiere una fuente de datos abiertos</h3>
          <p className="text-xs text-slate-500 mb-4">Formulario simulado: las sugerencias se muestran aquí pero no se envían ni se guardan.</p>
          <form onSubmit={submit} className="space-y-3 text-sm">
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block font-semibold text-slate-700">Nombre
                <input required className={input} value={form.nombre} onChange={set('nombre')} />
              </label>
              <label className="block font-semibold text-slate-700">Rol
                <select className={input} value={form.rol} onChange={set('rol')}>
                  <option>Estudiante</option><option>Profesor</option><option>Monitor</option>
                </select>
              </label>
            </div>
            <label className="block font-semibold text-slate-700">Fuente o dataset sugerido
              <input required className={input} value={form.fuente} onChange={set('fuente')} placeholder="Ej. Superfinanciera — Cartera por departamento" />
            </label>
            <label className="block font-semibold text-slate-700">Enlace (opcional)
              <input type="url" className={input} value={form.url} onChange={set('url')} placeholder="https://" />
            </label>
            <label className="block font-semibold text-slate-700">¿Para qué curso o tema sería útil?
              <textarea required rows={3} className={input} value={form.motivo} onChange={set('motivo')} />
            </label>
            <button className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-900 text-white font-semibold px-5 py-2.5 rounded-xl transition">
              <Send size={16} /> Enviar sugerencia
            </button>
            {ok && <p className="text-emerald-600 font-semibold inline-flex items-center gap-1.5 ml-3"><CheckCircle2 size={16} /> ¡Gracias por tu aporte!</p>}
          </form>
        </Card>
      </div>

      {sent.length > 0 && (
        <div className="mt-8">
          <h3 className="font-bold text-brand-900 mb-3">Sugerencias de esta sesión</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {sent.map((s) => (
              <Card key={s.id} className="p-4 text-sm">
                <p className="font-semibold text-brand-900">{s.fuente}</p>
                <p className="text-slate-600 mt-1">{s.motivo}</p>
                <p className="text-xs text-slate-500 mt-2">{s.nombre} · {s.rol}</p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
