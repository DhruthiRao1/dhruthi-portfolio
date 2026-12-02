import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero'
import Orbit from './components/Orbit'
import Studio from './components/Studio'
import { CLIPS, JOBS, PROFILE, REAL_PHOTO, SHOW_STUDIO, SKILLS, STATS, WORK } from './data'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [sources, setSources] = useState<Record<string, string>>({ ...CLIPS })
  const [copied, setCopied] = useState('Copy email')
  const main = useRef<HTMLDivElement>(null)

  // Scroll-driven reveals, counters and the timeline line
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-group').forEach((g) => {
        gsap.fromTo(g.querySelectorAll('.reveal'), { y: 48, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: g, start: 'top 80%' },
        })
      })
      gsap.utils.toArray<HTMLElement>('.count').forEach((el) => {
        const end = Number(el.dataset.v)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: end, duration: 1.4, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => { el.textContent = Math.round(obj.v) + (el.dataset.s || '') },
        })
      })
      gsap.fromTo('.tl-line', { scaleY: 0 }, {
        scaleY: 1, ease: 'none', transformOrigin: 'top',
        scrollTrigger: { trigger: '#journey', start: 'top 70%', end: 'bottom 60%', scrub: true },
      })
      gsap.from('.contact-card', {
        scale: 0.94, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-card', start: 'top 85%' },
      })
    }, main)
    return () => ctx.revert()
  }, [])

  const copy = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); setCopied('Copied ✓') } catch { setCopied('Copy failed') }
  }

  return (
    <div ref={main}>
      <nav className="fixed inset-x-0 top-0 z-30 flex flex-wrap items-center gap-5 bg-white/85 px-[max(5vw,16px)] py-3.5 backdrop-blur-md">
        <a href="#top" className="font-serif text-[22px] no-underline">{PROFILE.name} S</a>
        <div className="ml-auto flex flex-wrap items-center gap-5 text-sm">
          {[['About', '#about'], ['Work', '#work'], ['Journey', '#journey'], ['Skills', '#skills']].map(([t, h]) => (
            <a key={h} href={h} className="hidden text-mut hover:text-ink sm:inline">{t}</a>
          ))}
          <a href="#contact" className="rounded-full bg-ink px-4 py-2 text-white">Say hi</a>
        </div>
      </nav>

      <Hero sources={sources} />
      {SHOW_STUDIO && <Studio onLoad={(k, url) => setSources((s) => ({ ...s, [k]: url }))} />}

      <section id="about" className="reveal-group mx-auto grid max-w-[1240px] gap-10 px-[max(5vw,16px)] py-[clamp(48px,7vw,100px)] lg:grid-cols-2">
        <div>
          <div className="reveal mb-5 flex items-center gap-4">
            <img src={REAL_PHOTO} alt={`${PROFILE.name} S`} className="h-20 w-20 flex-none rounded-full object-cover object-top shadow-md" />
            <h2 className="text-[clamp(36px,5vw,52px)]">Hello, I'm {PROFILE.name}.</h2>
          </div>
          <p className="reveal mb-3.5 text-[17px]">I'm an AI-focused engineer with 5 years across enterprise technology and AI solution development, now a Senior Consultant at Capgemini working on agentic AI for banking and financial services.</p>
          <p className="reveal text-[17px]">I design Generative AI and agentic workflows with Python, LangChain, LangGraph and Google ADK on Vertex AI and Gemini, and I make them secure: prompt-injection prevention, guardrails, data masking and red-teaming.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label} className="reveal rounded-2xl bg-rose-soft p-[18px]">
              <b className="count block font-serif text-[clamp(34px,4vw,46px)] font-normal leading-none text-rose" data-v={s.value} data-s={s.suffix}>{s.value}{s.suffix}</b>
              <span className="text-sm text-mut">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <Orbit src={sources.orbit} />

      <section id="work" className="reveal-group mx-auto max-w-[1240px] px-[max(5vw,16px)] py-[clamp(48px,7vw,100px)]">
        <h2 className="reveal mb-6 text-[clamp(36px,5vw,52px)]">Selected work</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-4">
          {WORK.map((w) => (
            <article key={w.title} className="reveal flex flex-col gap-2.5 rounded-[20px] border border-line bg-white p-[22px] transition-[translate,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#f1c6d6] hover:shadow-[0_20px_40px_#d6336c1a]">
              <h3 className="text-[26px]">{w.title}</h3>
              <div className="text-[15px] font-bold text-rose">{w.impact}</div>
              <p className="m-0 text-[15px] text-mut">{w.desc}</p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">{w.tags.map((t) => <span key={t} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[13px]">{t}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section id="journey" className="reveal-group mx-auto max-w-[1240px] px-[max(5vw,16px)] py-[clamp(48px,7vw,100px)]">
        <h2 className="reveal mb-6 text-[clamp(36px,5vw,52px)]">Journey</h2>
        <div className="relative grid gap-7 pl-6">
          <span className="tl-line absolute top-0 bottom-0 left-0 w-0.5 bg-rose/40" aria-hidden />
          {JOBS.map((j) => (
            <div key={j.company} className="reveal relative">
              <span className="absolute top-2 -left-[31px] h-3.5 w-3.5 rounded-full bg-rose shadow-[0_0_0_4px_#fff]" aria-hidden />
              <h3 className="text-[26px]">{j.company}</h3>
              <div className="mt-0.5 mb-2 text-sm text-mut">{j.role} · {j.when}</div>
              <ul className="m-0 list-disc pl-[18px] text-neutral-700">{j.points.map((p) => <li key={p} className="mb-1">{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="reveal-group mx-auto max-w-[1240px] px-[max(5vw,16px)] py-[clamp(48px,7vw,100px)]">
        <h2 className="reveal mb-6 text-[clamp(36px,5vw,52px)]">What I work with</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3.5">
          {SKILLS.map(([h, list]) => (
            <div key={h} className="reveal rounded-2xl bg-rose-soft p-[18px]">
              <h3 className="mb-2.5 text-[22px]">{h}</h3>
              <div className="flex flex-wrap gap-1.5">{list.map((x) => <span key={x} className="rounded-full bg-white px-3 py-1 text-[13px]">{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-card mx-[max(5vw,16px)] mb-10 rounded-[28px] bg-ink px-5 py-[clamp(48px,7vw,90px)] text-center text-white">
        <h2 className="text-[clamp(40px,6vw,72px)]">Let's build something <i className="text-[#ff7aa8]">intelligent.</i></h2>
        <p className="mt-3 mb-6 text-neutral-400">Open to Generative AI, Agentic AI and AI security roles.</p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <a href={`mailto:${PROFILE.email}`} className="inline-flex min-h-[46px] items-center rounded-full bg-white px-5 font-semibold text-ink">{PROFILE.email}</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener" className="inline-flex min-h-[46px] items-center rounded-full border-[1.5px] border-white px-5 font-semibold">LinkedIn ↗</a>
          <button onClick={copy} className="inline-flex min-h-[46px] cursor-pointer items-center rounded-full border-[1.5px] border-white px-5 font-semibold">{copied}</button>
        </div>
      </section>
      <footer className="px-4 pb-8 text-center text-[13px] text-mut">{PROFILE.name} S · {PROFILE.city}</footer>
    </div>
  )
}
