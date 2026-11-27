import { Mail, Phone } from 'lucide-react'
import { project } from '../data/projectData.js'

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-slate-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 grid gap-4 md:grid-cols-2 text-sm">
        <div>
          <p className="font-semibold text-white">{project.institution}</p>
          <p>{project.university} · Proyecto de estudio {project.period}</p>
        </div>
        <div className="md:text-right space-y-1">
          <a className="inline-flex items-center gap-2 hover:text-white" href={`mailto:${project.email}`}>
            <Mail size={15} /> {project.email}
          </a>
          <p className="flex md:justify-end items-center gap-2"><Phone size={15} /> {project.phone}</p>
        </div>
      </div>
    </footer>
  )
}
