import { useState } from 'react'

const SLOTS: [string, string, string][] = [
  ['work', 'Working', 'Typing, headphones on (loops)'],
  ['left', 'Look left', 'Glances to her left'],
  ['right', 'Look right', 'Glances to her right'],
  ['hello', 'Hello', 'Headphones off, smiles, waves'],
  ['orbit', '360° orbit', 'Camera circles around her'],
]

// Preview panel: load AI clips from your device. Hide it with SHOW_STUDIO = false in data.ts.
export default function Studio({ onLoad }: { onLoad: (key: string, url: string) => void }) {
  const [done, setDone] = useState<Record<string, boolean>>({})
  return (
    <section className="mx-[max(5vw,16px)] my-6 grid gap-3 rounded-2xl border-[1.5px] border-dashed border-[#e3b5c6] bg-[#fff8fb] p-4" aria-label="Load character clips">
      <h3 className="text-[22px]">Character studio</h3>
      <p className="m-0 text-sm text-mut">Load your AI clips to preview them here. For the live site, save them in public/media as work.mp4, left.mp4, right.mp4, hello.mp4 and orbit.mp4.</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-2.5">
        {SLOTS.map(([k, t, d]) => (
          <label key={k} className={`relative grid min-h-14 cursor-pointer gap-0.5 rounded-xl border bg-white px-3 py-2.5 ${done[k] ? 'border-rose' : 'border-line'}`}>
            <b className="text-sm">{t}{done[k] && <span className="text-rose"> ✓</span>}</b>
            <small className="text-[13px] text-mut">{d}</small>
            <input type="file" accept="video/*" className="absolute h-px w-px opacity-0"
              onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; onLoad(k, URL.createObjectURL(f)); setDone((s) => ({ ...s, [k]: true })) }} />
          </label>
        ))}
      </div>
    </section>
  )
}
