import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

const KEYWORDS = /\b(VAR|RETURN|IF|NOT|TRUE|FALSE)\b/g
const FUNCS = /\b(CALCULATE|SUM|AVERAGEX|VALUES|SAMEPERIODLASTYEAR|ISBLANK|DIVIDE|TOTALYTD)\b/g

function highlight(line) {
  // escapa y colorea de forma sencilla (sin dependencias)
  const esc = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc
    .replace(/("[^"]*")/g, '<span style="color:#fbbf24">$1</span>')
    .replace(/(\[[^\]]+\])/g, '<span style="color:#7dd3fc">$1</span>')
    .replace(FUNCS, '<span style="color:#c4b5fd">$1</span>')
    .replace(KEYWORDS, '<span style="color:#f472b6">$1</span>')
}

export default function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = code
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <div className="relative rounded-xl bg-slate-900 text-slate-100 overflow-hidden">
      <button
        onClick={copy}
        className="absolute top-2 right-2 inline-flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-md bg-white/10 hover:bg-white/20 transition"
        aria-label="Copiar código DAX"
      >
        {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
        {copied ? 'Copiado' : 'Copiar'}
      </button>
      <pre className="p-4 pt-10 overflow-x-auto text-[13px] leading-relaxed font-mono">
        <code dangerouslySetInnerHTML={{ __html: code.split('\n').map(highlight).join('\n') }} />
      </pre>
    </div>
  )
}
