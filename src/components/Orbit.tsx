import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ORBIT_WORDS, PHOTO, PROFILE } from '../data'

gsap.registerPlugin(ScrollTrigger)

const CAPTIONS = [
  ['Agents that act.', 'Multi-agent systems that triage, decide and close the loop.'],
  ['Answers you can trust.', 'Enterprise RAG with fresh, filtered, accurate retrieval.'],
  ['Secure by design.', 'Guardrails, red-teaming and prompt-injection defence.'],
]

// 360° section: scroll (or drag) rotates the view. With media/orbit.mp4 the clip is scrubbed;
// without it, a 3D photo card spins inside a ring of skills.
export default function Orbit({ src }: { src: string }) {
  const section = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [hasClip, setHasClip] = useState(false)
  const [cap, setCap] = useState(0)
  const progress = useRef(0)
  const drag = useRef({ on: false, x: 0, offset: 0 })

  const render = () => {
    const p = (((progress.current + drag.current.offset) % 1) + 1) % 1
    const deg = p * 360
    if (card.current) card.current.style.transform = `rotateY(${deg}deg)`
    if (ring.current) ring.current.style.transform = `rotateX(-8deg) rotateY(${-deg * 1.5}deg)`
    const v = video.current
    if (v && v.readyState >= 1 && v.duration) v.currentTime = p * (v.duration - 0.05)
  }

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        progress.current = self.progress
        setCap(Math.min(2, Math.floor(self.progress * 3)))
        render()
      },
    })
    return () => st.kill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasClip])

  const down = (e: React.PointerEvent) => { drag.current.on = true; drag.current.x = e.clientX; (e.target as HTMLElement).setPointerCapture?.(e.pointerId) }
  const move = (e: React.PointerEvent) => {
    if (!drag.current.on) return
    drag.current.offset += (e.clientX - drag.current.x) / 900
    drag.current.x = e.clientX
    render()
  }
  const up = () => { drag.current.on = false }

  const n = ORBIT_WORDS.length
  return (
    <section ref={section} className="relative h-[300vh] bg-ink text-white" aria-label="360 degree view">
      <div className="sticky top-0 grid h-screen items-center gap-8 overflow-hidden px-[max(5vw,16px)] lg:grid-cols-[1fr_1.2fr]">
        <div className="order-2 lg:order-1">
          <p className="mb-3 text-sm font-semibold text-rose">360° · scroll or drag to rotate</p>
          <h2 key={cap} className="text-[clamp(40px,6vw,72px)] animate-[fadeUp_.5s_ease]">{CAPTIONS[cap][0]}</h2>
          <p className="mt-4 max-w-[38ch] text-lg text-neutral-300">{CAPTIONS[cap][1]}</p>
          <div className="mt-6 flex gap-2" aria-hidden>
            {CAPTIONS.map((_, i) => <span key={i} className={`h-1 rounded-full transition-all ${i === cap ? 'w-10 bg-rose' : 'w-4 bg-neutral-600'}`} />)}
          </div>
        </div>

        <div className="relative order-1 mx-auto aspect-[3/4] w-full max-w-[440px] cursor-grab touch-pan-y select-none active:cursor-grabbing lg:order-2"
          style={{ perspective: '1100px' }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <video ref={video} src={src} muted playsInline preload="auto"
            onLoadedData={() => setHasClip(true)} onError={() => setHasClip(false)}
            className="absolute inset-0 h-full w-full rounded-[32px] object-cover object-[50%_40%] shadow-2xl" style={{ opacity: hasClip ? 1 : 0 }} />
          {!hasClip && (
            <>
              <div ref={ring} className="pointer-events-none absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
                {ORBIT_WORDS.map((w, i) => (
                  <span key={w} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm backdrop-blur"
                    style={{ transform: `translate(-50%,-50%) rotateY(${(360 / n) * i}deg) translateZ(min(42vw,250px))`, backfaceVisibility: 'hidden' }}>{w}</span>
                ))}
              </div>
              <div className="absolute inset-[18%]" style={{ transformStyle: 'preserve-3d' }}>
                <div ref={card} className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
                  <img src={PHOTO} alt="Dhruthi S" className="absolute inset-0 h-full w-full rounded-[28px] object-cover shadow-2xl" style={{ backfaceVisibility: 'hidden' }} draggable={false} />
                  <div className="absolute inset-0 grid place-items-center rounded-[28px] bg-rose p-6 text-center" style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}>
                    <div><h3 className="text-5xl">{PROFILE.name} {PROFILE.initial}</h3><p className="mt-2 text-white/85">{PROFILE.role}</p></div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
