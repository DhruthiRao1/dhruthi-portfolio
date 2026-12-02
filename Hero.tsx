import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { PHOTO, PROFILE, STATS } from '../data'

type Mood = 'work' | 'left' | 'right' | 'hello'
const MOODS: Mood[] = ['work', 'left', 'right', 'hello']
const LABEL: Record<Mood, string> = {
  work: 'Working… move your cursor',
  left: 'She looks left',
  right: 'She looks right',
  hello: 'She noticed you!',
}
const TILT: Record<Mood, string> = {
  work: 'none',
  left: 'perspective(900px) rotateY(10deg) translateX(-10px)',
  right: 'perspective(900px) rotateY(-10deg) translateX(10px)',
  hello: 'scale(1.04)',
}

export default function Hero({ sources }: { sources: Record<string, string> }) {
  const root = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const vids = useRef<Partial<Record<Mood, HTMLVideoElement | null>>>({})
  const [mood, setMood] = useState<Mood>('work')
  const [ready, setReady] = useState<Partial<Record<Mood, boolean>>>({})
  const lastMove = useRef(0)

  // Intro animation: name rises letter by letter, then copy and scene
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.ch', { yPercent: 110, duration: 0.9, stagger: 0.05 })
        .from('.hero-fade', { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.5')
        .from(scene.current, { scale: 0.92, opacity: 0, duration: 1 }, 0.2)
        .from('.stat-side', { x: 30, opacity: 0, stagger: 0.12, duration: 0.6 }, '-=0.6')
    }, root)
    return () => ctx.revert()
  }, [])

  // Cursor zones decide the mood
  useEffect(() => {
    const track = (x: number, y: number) => {
      lastMove.current = performance.now()
      const r = scene.current?.getBoundingClientRect()
      if (!r) return
      const near = x > r.left - 40 && x < r.right + 40 && y > r.top - 40 && y < r.bottom + 40
      setMood(near ? 'hello' : x < r.left ? 'left' : x > r.right ? 'right' : 'work')
    }
    const onMove = (e: PointerEvent) => track(e.clientX, e.clientY)
    const onTouch = (e: TouchEvent) => track(e.touches[0].clientX, e.touches[0].clientY)
    // Back to work when the cursor leaves the page, or after a while on touch screens
    const onLeave = (e: MouseEvent) => { if (!e.relatedTarget) setMood('work') }
    document.addEventListener('mouseout', onLeave)
    const idle = setInterval(() => {
      if (matchMedia('(hover: none)').matches && performance.now() - lastMove.current > 6000) setMood('work')
    }, 500)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('touchstart', onTouch, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('touchstart', onTouch)
      document.removeEventListener('mouseout', onLeave)
      clearInterval(idle)
    }
  }, [])

  // Play the clip for the current mood from its start
  useEffect(() => {
    MOODS.forEach((m) => {
      const v = vids.current[m]
      if (!v) return
      if (m === mood && ready[m]) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else v.pause()
    })
  }, [mood, ready])

  const hasClip = !!ready[mood]

  return (
    <header ref={root} id="top" className="relative grid min-h-[min(100vh,900px)] items-center gap-6 px-[max(5vw,16px)] pt-24 pb-10 lg:grid-cols-[1fr_1.25fr_.8fr]"
      style={{ background: 'radial-gradient(50% 60% at 50% 55%, var(--color-rose-soft), #fff 70%)' }}>
      <div className="order-2 lg:order-1">
        <h1 className="text-[clamp(56px,8vw,112px)] text-rose" aria-label={`${PROFILE.name} ${PROFILE.initial}`}>
          <span className="block overflow-hidden" aria-hidden>
            {PROFILE.name.split('').map((c, i) => <span key={i} className="ch inline-block">{c}</span>)}
          </span>
          <span className="block overflow-hidden italic text-ink" aria-hidden>
            {PROFILE.initial.split('').map((c, i) => <span key={i} className="ch inline-block">{c}</span>)}
          </span>
        </h1>
        <p className="hero-fade mt-3 text-[15px] font-semibold">{PROFILE.role} · {PROFILE.city.split(',')[0]}</p>
        <p className="hero-fade mt-3 mb-6 max-w-[34ch] text-mut">{PROFILE.pitch}</p>
        <div className="hero-fade flex flex-wrap gap-2.5">
          <a href="#work" className="inline-flex min-h-[46px] items-center rounded-full border-[1.5px] border-ink bg-ink px-5 font-semibold text-white">See my work</a>
          <a href="#contact" className="inline-flex min-h-[46px] items-center rounded-full border-[1.5px] border-ink px-5 font-semibold">Contact</a>
        </div>
      </div>

      <div ref={scene} className="relative order-1 mx-auto aspect-[3/4] w-full max-w-[400px] lg:order-2 lg:max-w-[480px]">
        <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-neutral-100 shadow-[0_30px_60px_#d6336c22,0_0_0_1px_#0000000d] transition-transform duration-300 ease-out"
          style={{ transform: hasClip ? 'none' : TILT[mood] }}>
          <img src={PHOTO} alt="Dhruthi S" className="clip-media absolute inset-0 h-full w-full object-cover object-[50%_35%]" style={{ opacity: hasClip ? 0 : 1 }} />
          {MOODS.map((m) => (
            <video key={m + sources[m]} ref={(el) => { vids.current[m] = el }} src={sources[m]} muted playsInline preload="auto" loop={m === 'work'}
              onLoadedData={() => setReady((r) => ({ ...r, [m]: true }))}
              onError={() => setReady((r) => ({ ...r, [m]: false }))}
              poster={PHOTO} className="clip-media absolute inset-0 h-full w-full object-cover object-[50%_35%]" style={{ opacity: m === mood && ready[m] ? 1 : 0 }} />
          ))}
          <div className={`absolute top-[8%] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-4 py-2.5 font-semibold shadow-xl transition duration-300 ${mood === 'hello' ? 'opacity-100' : 'translate-y-2 scale-90 opacity-0'}`}>
            Oh hi! 👋 Welcome in.
          </div>
          <div className="absolute bottom-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/80 px-3.5 py-1.5 text-[13px] text-white">{LABEL[mood]}</div>
        </div>
      </div>

      <div className="order-3 grid grid-cols-3 gap-4 lg:grid-cols-1">
        {STATS.slice(0, 3).map((s) => (
          <div key={s.label} className="stat-side border-t border-line pt-2.5">
            <b className="block font-serif text-[clamp(28px,3vw,36px)] font-normal leading-none text-rose">{s.value}{s.suffix}</b>
            <span className="text-sm text-mut">{s.label}</span>
          </div>
        ))}
      </div>
    </header>
  )
}
