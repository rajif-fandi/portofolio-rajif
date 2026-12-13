import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Code2 } from "lucide-react";
import {
  designTools,
  devTools,
  experiences,
  featuredCount,
  profile,
  projects,
  type Tool,
} from "../data";

const totalProjects = projects.length + featuredCount;
import { Reveal, SectionHeading } from "./ui";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

/** Repeat the list so one half of the track is always wider than the viewport. */
function fill(tools: Tool[], min = 12) {
  const out: Tool[] = [];
  while (out.length < min) out.push(...tools);
  return out;
}

/** Card tabs sit at one of three positions, like a real run of index cards. */
const tabAt = ["left-2", "left-1/2 -translate-x-1/2", "right-2"];

/**
 * A catalogue drawer: a label holder on the front, and the tools filed inside as index cards
 * that drift past slowly. Hovering a card pulls it up out of the drawer.
 */
function Drawer({
  no,
  label,
  range,
  tools,
  reverse = false,
}: {
  no: string;
  label: string;
  range: string;
  tools: Tool[];
  reverse?: boolean;
}) {
  const half = fill(tools);
  const track = useRef<HTMLDivElement>(null);

  // The row drifts on its own, but it is a real scroller: trackpad, swipe and mouse-drag all move it.
  // Two copies of the cards sit side by side, so jumping by one copy's width loops without a seam.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const SPEED = 28; // px per second
    let raf = 0;
    let last = performance.now();
    let pos = 0;
    let set = -1; // the scrollLeft we last wrote, to tell our own scrolls from the user's
    let hovering = false;
    let resumeAt = 0;
    let drag: { id: number; x: number; start: number } | null = null;

    const loop = () => el.scrollWidth / 2;
    const wrap = () => {
      const h = loop();
      if (el.scrollLeft < 2) el.scrollLeft += h;
      else if (el.scrollLeft > 2 * h - el.clientWidth - 2) el.scrollLeft -= h;
      pos = el.scrollLeft;
      set = el.scrollLeft;
    };
    el.scrollLeft = loop() / 2;
    pos = el.scrollLeft;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce && !hovering && !drag && now > resumeAt) {
        pos += (reverse ? -1 : 1) * SPEED * dt;
        el.scrollLeft = pos;
        set = el.scrollLeft;
        if (Math.abs(pos - el.scrollLeft) > 1) pos = el.scrollLeft;
        wrap();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onScroll = () => {
      if (Math.abs(el.scrollLeft - set) <= 1) return;
      // the user moved it: follow them, and wait a moment before drifting again
      resumeAt = performance.now() + 2500;
      wrap();
    };
    const enter = (e: PointerEvent) =>
      e.pointerType === "mouse" && (hovering = true);
    const leave = () => {
      hovering = false;
      resumeAt = performance.now() + 600;
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, start: el.scrollLeft };
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      el.scrollLeft = drag.start - (e.clientX - drag.x);
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      el.style.cursor = "";
      resumeAt = performance.now() + 2500;
      wrap();
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [reverse]);

  return (
    <div className="rounded-[10px] border border-black/10 bg-[#e9e2d2] p-2.5 shadow-[0_24px_40px_-30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] sm:p-3">
      {/* inside of the drawer: cards stand in it, their feet hidden behind the front lip */}
      <div className="relative overflow-hidden rounded-[6px] bg-[#d8cfbc] shadow-[inset_0_10px_18px_-8px_rgba(0,0,0,0.35)] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          ref={track}
          className="cursor-grab select-none overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max gap-2.5 px-2 pt-10">
            {[...half, ...half].map((t, i) => (
              <div
                key={i}
                aria-hidden={i >= half.length || undefined}
                // this slot never moves, so the pointer stays "on" the card while it rises (no bouncing at its bottom edge)
                className="group/card relative h-[118px] w-[112px] shrink-0"
              >
                <div
                  className="relative h-full w-full translate-y-3 transition-transform duration-300 ease-out group-hover/card:-translate-y-5"
                  style={{ rotate: `${((i % 5) - 2) * 0.7}deg` }}
                >
                  {/* the card's tab */}
                  <span
                    className={`absolute -top-3 h-4 w-11 rounded-t-[4px] border border-b-0 border-black/10 bg-[#fffdf6] ${tabAt[i % 3]}`}
                  />
                  <div className="relative flex h-full flex-col items-center rounded-[4px] border border-black/10 bg-[#fffdf6] px-2 pt-4 shadow-[0_6px_12px_-8px_rgba(0,0,0,0.4)] [background-image:repeating-linear-gradient(180deg,transparent_0_21px,rgba(60,90,140,0.1)_21px_22px)]">
                    <span className="absolute inset-x-2 top-2 h-px bg-[#b3362c]/50" />
                    <img
                      src={t.logo}
                      alt={t.name}
                      loading="lazy"
                      draggable={false}
                      className="mt-1.5 h-8 w-8 object-contain transition-transform duration-300 group-hover/card:scale-110"
                    />
                    <span className="mt-2.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.08em] text-[#111]/75">
                      {t.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* front lip of the drawer */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-b from-[#e4dccb] to-[#e9e2d2] shadow-[0_-6px_10px_-6px_rgba(0,0,0,0.35)]" />
      </div>

      {/* drawer front: label holder and pull */}
      <div className="flex items-center justify-center gap-4 pb-1 pt-3">
        <span className="rounded-[3px] border-2 border-[#3a3a3a]/70 bg-[#fffdf6] px-4 py-1 text-center shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)]">
          <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-[#111]/45">
            Drawer {no} · {range}
          </span>
          <span className="block font-display text-lg italic leading-tight text-[#111]">
            {label}
          </span>
        </span>
        <span className="hidden h-3 w-14 rounded-full bg-gradient-to-b from-[#5a5a5a] to-[#2a2a2a] shadow-[0_2px_3px_rgba(0,0,0,0.3)] sm:block" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About, written as a library catalogue card for the Project Library  */
/* in the hero: the card slides out of its drawer, the fields type     */
/* themselves in, the notes ink in word by word as you scroll, and     */
/* the counts are rubber-stamped on.                                   */
/* ------------------------------------------------------------------ */

const RULE = 34; // px between the card's printed lines
const ruled = `repeating-linear-gradient(180deg, transparent 0 ${RULE - 1}px, rgba(60,90,140,0.13) ${RULE - 1}px ${RULE}px)`;
const ease = [0.22, 1, 0.36, 1] as const;

const story = [
  "I'm a web developer and graphic designer. I build websites and web apps end-to-end — from interface design to database and deployment — and create the visual identity that goes with them.",
  "My work is already used by real businesses: a boutique resort that takes bookings and payments through the website I built, and a coffee shop team that runs its daily operations on my app.",
];

/** One word of the notes: faint pencil until the scroll reaches it, then ink. */
function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {word}{" "}
    </motion.span>
  );
}

function InkedNotes() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });
  const words = story.map((p) => p.split(" "));
  const total = words.reduce((n, w) => n + w.length, 0);
  let at = 0;
  return (
    <div
      ref={ref}
      className="space-y-[34px] font-display text-[22px] leading-[34px] text-[#111] md:text-[25px]"
    >
      {words.map((para, pi) => (
        <p key={pi}>
          {para.map((w, wi) => {
            const i = at++;
            return reduce ? (
              <span key={wi}>{w} </span>
            ) : (
              <Word
                key={wi}
                word={w}
                progress={scrollYProgress}
                range={[i / total, Math.min(1, (i + 3) / total)]}
              />
            );
          })}
        </p>
      ))}
    </div>
  );
}

/** A catalogue field, typed onto its line when the card comes into view. */
function Field({
  label,
  children,
  i,
}: {
  label: string;
  children: React.ReactNode;
  i: number;
}) {
  return (
    <div
      className="grid grid-cols-[92px_1fr] items-baseline gap-3 pt-[9px] sm:grid-cols-[120px_1fr]"
      style={{ minHeight: RULE }}
    >
      <span className="pb-[7px] font-mono text-[10px] uppercase tracking-[0.18em] text-[#111]/45">
        {label}
      </span>
      <motion.span
        className="pb-[5px] font-mono text-[13px] leading-[1.35] text-[#111] sm:text-[14px]"
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)" },
          shown: {
            clipPath: "inset(0 0% 0 0)",
            transition: {
              duration: 0.7,
              delay: 0.5 + i * 0.22,
              ease: "linear",
            },
          },
        }}
      >
        {children}
      </motion.span>
    </div>
  );
}

/** Rubber stamp: comes down hard, a little crooked, and leaves uneven ink. */
function Stamp({
  children,
  label,
  tilt,
  delay,
}: {
  children: React.ReactNode;
  label: string;
  tilt: number;
  delay: number;
}) {
  return (
    <motion.div
      className="relative flex h-[118px] w-[118px] shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-[#111] text-[#111] mix-blend-multiply"
      style={{
        maskImage:
          "radial-gradient(circle at 30% 30%, black 55%, rgba(0,0,0,0.7) 80%, rgba(0,0,0,0.85))",
      }}
      variants={{
        hidden: { scale: 2.1, opacity: 0, rotate: tilt - 25 },
        shown: {
          scale: 1,
          opacity: 0.82,
          rotate: tilt,
          transition: { type: "spring", stiffness: 420, damping: 18, delay },
        },
      }}
    >
      <span className="absolute inset-[6px] rounded-full border border-dashed border-[#111]/70" />
      <span className="font-display text-[44px] font-semibold leading-none">
        {children}
      </span>
      <span className="mt-1 max-w-[80px] text-center text-[8px] font-bold uppercase leading-tight tracking-[0.18em]">
        {label}
      </span>
    </motion.div>
  );
}

function CatalogueCard() {
  return (
    <motion.div
      className="relative mx-auto max-w-5xl"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-120px" }}
    >
      {/* the drawer's other cards, and an A–Z divider tab, peeking out behind */}
      <span className="absolute inset-x-6 -top-3 bottom-6 rotate-[1.4deg] rounded-[6px] border border-black/[0.06] bg-[#f3eee2]" />
      <span className="absolute inset-x-3 -top-1.5 bottom-3 -rotate-[0.8deg] rounded-[6px] border border-black/[0.06] bg-[#f7f3ea]" />
      <span className="absolute -top-9 left-10 rounded-t-[6px] border border-b-0 border-black/10 bg-[#ebe4d4] px-5 pb-4 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#111]/60">
        F — Fandi
      </span>

      <motion.article
        className="relative overflow-hidden rounded-[6px] border border-black/10 bg-[#fffdf6] px-6 pb-14 pt-6 shadow-[0_30px_60px_-35px_rgba(0,0,0,0.35)] md:px-12 md:pt-9"
        variants={{
          hidden: { y: 90, rotate: 0 },
          shown: { y: 0, rotate: -0.6, transition: { duration: 0.9, ease } },
        }}
      >
        {/* paper: faint grain at the edges */}
        <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(120,100,60,0.08))]" />

        {/* header: call number and the printed red rule */}
        <div className="relative flex flex-wrap items-end justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#111]/55">
          <span>
            Call no. <span className="text-[#111]">RF · 2026 · 001</span>
          </span>
          <span>Project Library · Catalogue</span>
        </div>
        <div className="relative mt-3 h-[2px] bg-[#b3362c]/70" />
        <div className="relative mt-[3px] h-px bg-[#b3362c]/40" />

        <div className="relative mt-2 grid gap-x-10 md:grid-cols-[1fr_auto]">
          {/* fields, on the card's printed lines */}
          <div
            style={{
              backgroundImage: ruled,
              backgroundPosition: `0 ${RULE - 1}px`,
            }}
          >
            <Field i={0} label="Author">
              Fandi, Rajif.
            </Field>
            <Field i={1} label="Title">
              {profile.role}
            </Field>
            <Field i={2} label="Education">
              {profile.campus} — Software Engineering Technology
            </Field>
            <Field i={3} label="Location">
              {profile.location} · open to remote collaboration
            </Field>
            <Field i={4} label="Subjects">
              Web development · UI/UX · Visual identity · Multimedia
            </Field>
          </div>

          {/* stamps */}
          <div className="mt-8 flex justify-center gap-5 md:mt-2 md:flex-col md:justify-start md:gap-3">
            <Stamp tilt={-11} delay={1.7} label="Projects shipped">
              <Counter to={totalProjects} suffix="+" />
            </Stamp>
            <Stamp tilt={8} delay={2} label="Roles held">
              <Counter to={experiences.length} />
            </Stamp>
          </div>
        </div>

        {/* notes, inked in as you scroll */}
        <div className="relative mt-10" style={{ backgroundImage: ruled }}>
          <p
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#111]/45"
            style={{ lineHeight: `${RULE}px` }}
          >
            Notes
          </p>
          <InkedNotes />
        </div>

        {/* issue record, like the date-due slip on a library card */}
        <div className="relative mt-10">
          <div className="grid grid-cols-[72px_1fr] border-b border-[#111]/25 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#111]/45 sm:grid-cols-[110px_1fr_1fr]">
            <span>Year</span>
            <span>Issued to</span>
            <span className="hidden sm:block">As</span>
          </div>
          {experiences.slice(0, 3).map((e, i) => (
            <motion.div
              key={e.title}
              className="grid grid-cols-[72px_1fr] gap-y-1 border-b border-dashed border-[#111]/15 py-2.5 font-mono text-[12px] text-[#111]/80 sm:grid-cols-[110px_1fr_1fr]"
              variants={{
                hidden: { opacity: 0, x: -8 },
                shown: {
                  opacity: 1,
                  x: 0,
                  transition: { delay: 1.2 + i * 0.12, duration: 0.5, ease },
                },
              }}
            >
              <span className="text-[#111]/55">{e.year}</span>
              <span>{e.company}</span>
              <span className="col-start-2 text-[#111]/55 sm:col-start-auto">
                {e.title}
              </span>
            </motion.div>
          ))}
        </div>

        {/* the hole for the drawer rod */}
        <span className="absolute bottom-4 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-[#faf8f3] shadow-[inset_0_2px_4px_rgba(0,0,0,0.25)]" />
      </motion.article>
    </motion.div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <SectionHeading
        index="I"
        eyebrow="About"
        title={
          <>
            Where code meets <span className="text-gold italic">craft</span>.
          </>
        }
      />

      <div className="mt-16">
        <CatalogueCard />
      </div>

      {/* Tools — filed in the catalogue drawers */}
      <Reveal delay={0.1} className="mt-16">
        <div className="mb-5 flex items-center gap-3">
          <Code2 className="h-5 w-5 text-[#111]/70" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted">
            Tools I work with
          </p>
          <span className="h-px flex-1 bg-[#111]/15" />
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#111]/45 sm:block">
            {devTools.length + designTools.length} cards on file
          </span>
        </div>
        <div className="space-y-5">
          <Drawer no="01" range="Code" label="Development" tools={devTools} />
          <Drawer
            no="02"
            range="Visual"
            label="Design & Media"
            tools={designTools}
            reverse
          />
        </div>
      </Reveal>
    </section>
  );
}
