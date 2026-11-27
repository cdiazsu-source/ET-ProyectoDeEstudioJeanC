import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronDown, Clock, Circle, GraduationCap, Users, UserCheck } from 'lucide-react'
import { project, team, cortes, activities } from '../data/projectData.js'
import { Card, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx'

const statusTone = { Cumplido: 'emerald', 'En curso': 'amber', Pendiente: 'slate' }
const StatusIcon = ({ s }) =>
  s === 'Cumplido' ? <CheckCircle2 className="text-emerald-600" size={20} /> : s === 'En curso' ? <Clock className="text-amber-pbi" size={20} /> : <Circle className="text-slate-400" size={20} />

export default function Inicio() {
  const [open, setOpen] = useState(3)
  const audienceIcons = [GraduationCap, Users, UserCheck]
  return (
    <>
      <section className="bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-3">
            <Badge tone="amber">Proyecto de estudio {project.period}</Badge>
            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight">
              Modelado de datos con el banco de datos abiertos de Colombia
            </h1>
            <p className="mt-5 text-blue-100 text-lg leading-relaxed">{project.purpose}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full bg-white/15 text-sm font-medium">{t}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/entidades" className="inline-flex items-center gap-2 bg-amber-pbi text-slate-900 font-semibold px-5 py-3 rounded-xl hover:brightness-110 transition">
                Explorar entidades <ArrowRight size={18} />
              </Link>
              <Link to="/dax-lab" className="inline-flex items-center gap-2 bg-white/15 font-semibold px-5 py-3 rounded-xl hover:bg-white/25 transition">
                Ir al DAX Lab
              </Link>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
              <p className="text-sm text-blue-100">Avance global a la fecha</p>
              <p className="text-6xl font-extrabold mt-1">{project.progress}%</p>
              <div className="mt-4 h-3 rounded-full bg-white/20 overflow-hidden">
                <motion.div className="h-full bg-amber-pbi" initial={{ width: 0 }} animate={{ width: `${project.progress}%` }} transition={{ duration: 1 }} />
              </div>
              <p className="mt-4 text-sm text-blue-100">Cortes 1 y 2 cumplidos · Corte 3 en curso · Corte 4 pendiente</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-14">
        <SectionTitle eyebrow="Público objetivo" title="¿Para quién es este banco de datos?">
          Recursos reproducibles para llevar datos abiertos reales al aula de la Facultad de Ciencias Económicas.
        </SectionTitle>
        <div className="grid sm:grid-cols-3 gap-4">
          {project.audience.map((a, i) => {
            const Icon = audienceIcons[i]
            return (
              <Card key={a} className="p-5 flex items-center gap-4">
                <span className="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 grid place-items-center"><Icon size={22} /></span>
                <span className="font-semibold text-brand-900">{a}</span>
              </Card>
            )
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-14">
        <SectionTitle eyebrow="Objetivos" title="Qué buscamos lograr" />
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="p-6">
            <h3 className="font-bold text-brand-900 mb-2">Objetivo general</h3>
            <p className="text-slate-600 leading-relaxed">{project.objectives.general}</p>
          </Card>
          <Card className="p-6">
            <h3 className="font-bold text-brand-900 mb-2">Objetivos específicos</h3>
            <ul className="space-y-2 text-slate-600">
              {project.objectives.specific.map((o) => (
                <li key={o} className="flex gap-2"><CheckCircle2 size={18} className="shrink-0 mt-0.5 text-brand-500" />{o}</li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-14">
        <SectionTitle eyebrow="Equipo" title="Integrantes" />
        <div className="grid sm:grid-cols-2 gap-4">
          {team.map((m) => (
            <Card key={m.name} className="p-6 flex items-center gap-4">
              <span className="w-14 h-14 rounded-full bg-brand-700 text-white grid place-items-center font-bold text-lg">{m.initials}</span>
              <div>
                <p className="font-bold text-brand-900">{m.name}</p>
                <Badge tone={m.role.includes('Máster') ? 'blue' : 'amber'}>{m.role}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-14">
        <SectionTitle eyebrow="Tracker de entregables" title="Cortes 1 al 4">
          Haz clic en cada corte para ver qué se pedía, su avance y los criterios de aprobación.
        </SectionTitle>
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-3">
            {cortes.map((c) => {
              const isOpen = open === c.id
              return (
                <Card key={c.id} className={isOpen ? 'ring-2 ring-brand-500/30' : ''}>
                  <button
                    className="w-full p-4 flex items-center gap-4 text-left"
                    onClick={() => setOpen(isOpen ? null : c.id)}
                    aria-expanded={isOpen}
                  >
                    <StatusIcon s={c.status} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-brand-900">{c.name}</span>
                        <Badge tone={statusTone[c.status]}>{c.status}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{c.month}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex-1"><ProgressBar value={c.progress} color={c.progress === 100 ? '#059669' : '#F59E0B'} /></div>
                        <span className="text-sm font-semibold tabular-nums">{c.progress}%</span>
                      </div>
                    </div>
                    <ChevronDown className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} size={20} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="px-4 pb-5 grid md:grid-cols-2 gap-5 text-sm">
                          <div>
                            <p className="font-semibold text-brand-900 mb-2">Lo que se pedía</p>
                            <ul className="space-y-2 text-slate-600 list-disc pl-4">
                              {c.asked.map((a) => <li key={a}>{a}</li>)}
                            </ul>
                          </div>
                          <div>
                            <p className="font-semibold text-brand-900 mb-2">Criterios de aprobación</p>
                            <ul className="space-y-2 text-slate-600">
                              {c.criteria.map((a) => (
                                <li key={a} className="flex gap-2"><CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-600" />{a}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              )
            })}
          </div>
          <Card className="lg:col-span-2 p-5 h-fit">
            <h3 className="font-bold text-brand-900 mb-4">Grado de cumplimiento por actividad</h3>
            <ul className="space-y-4">
              {activities.map((a) => (
                <li key={a.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700">{a.name}</span>
                    <span className="tabular-nums font-semibold">{a.pct}%</span>
                  </div>
                  <ProgressBar value={a.pct} color={a.pct === 100 ? '#059669' : a.pct >= 50 ? '#F59E0B' : '#94A3B8'} />
                  <p className="text-[11px] text-slate-500 mt-1">{a.state}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </>
  )
}
