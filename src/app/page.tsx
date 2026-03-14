"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/* ---------------------------------------------
   CONSTANTS
--------------------------------------------- */
const SITE = {
  email: "contacto@cpgestudioia.tech",
  phone: "+34 624 013 936",
};

/* ---------------------------------------------
   DATA
--------------------------------------------- */
const FEATURES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "AI Phone Answering",
    description:
      "An AI voice agent handles calls while you're tattooing. Answers questions, collects info and routes urgent calls. Available 24/7.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: "Automatic WhatsApp",
    description:
      "Auto-replies on WhatsApp Business. Pricing, availability, styles, and bookings. Without touching your phone.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Instagram DM Integration",
    description:
      "Handles Instagram direct messages automatically. Answers inquiries, shows availability and captures leads from your profile.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "24/7 Appointment Booking",
    description:
      "Clients book, reschedule or cancel anytime. Assignment by artist and style. Auto pricing and deposit calculation.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    title: "No-Show Prevention",
    description:
      "WhatsApp reminder at 48h, confirmation at 24h, and automatic absence detection. Cut last-minute cancellations.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Full Dashboard",
    description:
      "Real-time appointments, client profiles with history, revenue and no-show stats, and artist management.",
  },
];

const PAIN_POINTS = [
  {
    stat: "3-5",
    text: "clients lost per month from unanswered calls while you're tattooing",
  },
  {
    stat: "47%",
    text: "of WhatsApp messages go unanswered in studios without automation",
  },
  {
    stat: "15-20%",
    text: "of appointments lost to no-shows without automatic reminders",
  },
];

const STEPS = [
  {
    step: "01",
    title: "We set up your studio",
    description:
      "In 48 hours we configure the agent with your artists, styles, prices and schedule. No technical hassle.",
  },
  {
    step: "02",
    title: "The agent starts working",
    description:
      "Answers calls, WhatsApp & Instagram automatically. Manages appointments and sends reminders. 24/7.",
  },
  {
    step: "03",
    title: "You earn more",
    description:
      "Fewer no-shows, more bookings, zero lost clients from missed calls. You just focus on tattooing.",
  },
];

const TESTIMONIALS = [
  {
    name: "Jake Morrison",
    studio: "Iron & Ink, Austin TX",
    text: "Since we got InkAgent, last-minute cancellations dropped 60%. The WhatsApp reminders are a game-changer.",
    rating: 5,
  },
  {
    name: "Mia Chen",
    studio: "Lotus Tattoo, Brooklyn NY",
    text: "No more walk-ins without confirmation. Everyone goes through the system and by the time they sit down, everything's already settled.",
    rating: 5,
  },
  {
    name: "Carlos Rivera",
    studio: "Neon Ink, Miami FL",
    text: "Half my bookings come in at night, when nobody used to answer. InkAgent works while I sleep.",
    rating: 5,
  },
];

const PRICING_EXAMPLES = [
  { artists: 1, price: 59 },
  { artists: 2, price: 99 },
  { artists: 3, price: 139 },
  { artists: 5, price: 199 },
  { artists: 10, price: 349 },
];

const ALL_FEATURES = [
  "Full dashboard with KPIs",
  "Visual calendar by artist",
  "Appointment, client & artist management",
  "WhatsApp automation 24/7",
  "AI voice agent",
  "Automatic reminders",
  "No-show detection",
  "Aftercare automation",
  "Instagram DM integration",
  "WhatsApp & email support",
];

const FAQ_ITEMS = [
  {
    q: "How does per-artist pricing work?",
    a: "First artist is $59/mo. Each additional artist is $40/mo. Every artist gets full access to all features.",
  },
  {
    q: "Does it work with my WhatsApp number?",
    a: "Yes. We connect to your existing WhatsApp Business. No need to change your number or device.",
  },
  {
    q: "What if a client needs to talk to a real person?",
    a: "The agent detects when a conversation needs human attention and transfers it to you automatically with full context.",
  },
  {
    q: "How long does setup take?",
    a: "48 hours. We handle everything: setting up your artists, styles, prices and schedule. We just need a 30-minute initial call.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. No lock-in, no penalties. Cancel and it deactivates at the end of your billing period.",
  },
  {
    q: "Does the voice agent sound natural?",
    a: "Very natural. It uses advanced conversational AI that adapts to your studio's tone. Clients don't notice it's an agent.",
  },
  {
    q: "What languages does it support?",
    a: "English and Spanish out of the box. Other languages available on request.",
  },
  {
    q: "Does it integrate with my current booking system?",
    a: "InkAgent includes its own scheduler, but we can integrate with Google Calendar or other systems if you need.",
  },
];

/* ---------------------------------------------
   SECTION COMPONENTS
--------------------------------------------- */
function Section({
  children,
  className = "",
  id,
  pattern = "none",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  pattern?: "grid" | "dots" | "none";
}) {
  const patternClass = pattern === "grid" ? "grid-pattern" : pattern === "dots" ? "dot-pattern" : "";
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${patternClass} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {children}
      </motion.div>
    </section>
  );
}

function SectionHeader({ label, title, description }: { label?: string; title: string; description?: string }) {
  return (
    <div className="mb-14 text-center max-w-3xl mx-auto">
      {label && <span className="inline-block text-primary-light text-sm font-semibold tracking-wider uppercase mb-3">{label}</span>}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">{title}</h2>
      {description && <p className="mt-5 text-lg text-muted leading-relaxed">{description}</p>}
    </div>
  );
}

function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200";
  const sizes = { sm: "px-4 py-2 text-sm", md: "px-6 py-3 text-sm", lg: "px-8 py-4 text-base" };
  const variants = {
    primary: "bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20",
    outline: "border border-border text-foreground hover:bg-surface-light hover:border-primary/50",
  };
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`;

  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>;
}

/* ---------------------------------------------
   HERO
--------------------------------------------- */
function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden animated-gradient">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/8 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-orange-500/8 rounded-full blur-[128px]" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-yellow-500/6 rounded-full blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase mb-6 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            New: Now with WhatsApp & Instagram
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 text-foreground"
          >
            Your studio runs{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              24/7
            </span>
            . Even while you ink.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg sm:text-xl text-muted leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            InkAgent answers calls, WhatsApp & Instagram. Your clients book,
            reschedule or cancel anytime. You focus on what you do best:
            tattooing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href="#demo" size="lg">
              Request a free demo
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
            <Button href="#features" variant="outline" size="lg">
              See how it works
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 text-sm text-muted"
          >
            No credit card &middot; Setup in 48h &middot; From $59/mo &middot; Cancel anytime
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="rounded-2xl bg-surface border border-border p-6 sm:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Today's bookings", value: "8", color: "text-amber-400" },
                { label: "Clients", value: "142", color: "text-emerald-400" },
                { label: "Monthly revenue", value: "$4,280", color: "text-blue-400" },
                { label: "No-shows", value: "4%", color: "text-rose-400" },
              ].map((kpi) => (
                <div key={kpi.label} className="text-center p-4 rounded-xl bg-background border border-border">
                  <span className={`text-2xl sm:text-3xl font-bold ${kpi.color}`}>{kpi.value}</span>
                  <p className="text-xs text-muted mt-1">{kpi.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------
   PROBLEM
--------------------------------------------- */
function ProblemSection() {
  return (
    <Section pattern="dots">
      <SectionHeader
        label="The problem"
        title="You're losing clients without knowing it"
        description="While you're tattooing, you can't pick up the phone. WhatsApp messages pile up. And no-shows cost you money."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PAIN_POINTS.map((point, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center p-8 rounded-2xl bg-surface border border-border"
          >
            <span className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              {point.stat}
            </span>
            <p className="mt-4 text-muted leading-relaxed">{point.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 text-center text-muted max-w-2xl mx-auto"
      >
        Losing 3 clients a month already costs more than the subscription.
        InkAgent pays for itself from day one.
      </motion.p>
    </Section>
  );
}

/* ---------------------------------------------
   FEATURES
--------------------------------------------- */
function FeaturesSection() {
  return (
    <Section id="features" pattern="grid">
      <SectionHeader
        label="Features"
        title="Everything your studio needs"
        description="Multi-channel support, appointment management and no-show prevention. All automated."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group p-6 sm:p-8 rounded-2xl bg-surface border border-border hover:border-amber-500/40 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
            <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------------------------
   HOW IT WORKS
--------------------------------------------- */
function HowItWorks() {
  return (
    <Section>
      <SectionHeader
        label="How it works"
        title="Live in 48 hours"
        description="We handle everything. You just keep tattooing."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative p-8 rounded-2xl bg-surface border border-border"
          >
            <span className="text-6xl font-black text-amber-500/10 absolute top-4 right-6">{step.step}</span>
            <div className="relative">
              <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted leading-relaxed">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------------------------
   WHATSAPP DEMO
--------------------------------------------- */
function WhatsAppDemo() {
  return (
    <Section pattern="dots">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="inline-block text-amber-400 text-sm font-semibold tracking-wider uppercase mb-3">
            Automatic WhatsApp
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
            Replies in seconds.{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Without touching your phone.
            </span>
          </h2>
          <p className="text-muted leading-relaxed mb-6">
            InkAgent connects to your WhatsApp Business and automatically replies
            to pricing, availability, style and booking inquiries. If something
            needs human attention, it alerts you with full context.
          </p>
          <ul className="space-y-3 mb-8">
            {[
              "Instant 24/7 replies",
              "Availability check by artist",
              "Auto pricing and deposit calculation",
              "Human handoff when needed",
              "Aftercare instructions sent automatically",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-muted">
                <svg className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
          <div className="rounded-2xl bg-surface border border-border p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">WhatsApp Business</p>
                <p className="text-xs text-muted">InkAgent replying</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-end">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
                  <p className="text-sm text-foreground">Hey! I want a Japanese sleeve on my forearm. How much would that be?</p>
                  <p className="text-[10px] text-muted mt-1 text-right">10:47 PM</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-background border border-border rounded-2xl rounded-tl-sm px-4 py-2 max-w-[80%]">
                  <p className="text-sm text-foreground">Hey! Great choice. For a Japanese forearm piece (half sleeve), the range is $400-600 depending on the design. Our specialist is Alex. Want me to book a free consultation?</p>
                  <p className="text-[10px] text-muted mt-1">10:47 PM &middot; InkAgent</p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl rounded-tr-sm px-4 py-2 max-w-[80%]">
                  <p className="text-sm text-foreground">Yeah, sounds good! What days is he free?</p>
                  <p className="text-[10px] text-muted mt-1 text-right">10:48 PM</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-background border border-border rounded-2xl rounded-tl-sm px-4 py-2 max-w-[80%]">
                  <p className="text-sm text-foreground">Alex has openings Thursday the 18th at 11 AM or Friday the 19th at 4 PM. Which works better for you?</p>
                  <p className="text-[10px] text-muted mt-1">10:48 PM &middot; InkAgent</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -top-3 -right-3 w-20 h-20 bg-amber-500/10 rounded-full blur-[40px]" />
          <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-orange-500/10 rounded-full blur-[30px]" />
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------
   TESTIMONIALS
--------------------------------------------- */
function TestimonialsSection() {
  return (
    <Section>
      <SectionHeader
        label="Testimonials"
        title="What studios are saying"
        description="Tattoo studios across the US already use InkAgent to never miss a client."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="p-6 sm:p-8 rounded-2xl bg-surface border border-border"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <svg key={j} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-muted leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
            <div>
              <p className="font-semibold text-foreground text-sm">{t.name}</p>
              <p className="text-xs text-muted">{t.studio}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------------------------
   PRICING
--------------------------------------------- */
function PricingSection() {
  return (
    <Section id="pricing" pattern="grid">
      <SectionHeader
        label="Pricing"
        title="Per-artist pricing. Everything included."
        description="First artist $59/mo. Each additional artist $40/mo. No surprises."
      />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-gradient-to-b from-amber-500/10 to-surface border border-amber-500/30 p-8 sm:p-10 mb-10"
        >
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
            {PRICING_EXAMPLES.map((ex) => (
              <div key={ex.artists} className="text-center p-4 rounded-xl bg-background border border-border">
                <span className="text-2xl sm:text-3xl font-bold text-foreground">
                  ${ex.price}
                </span>
                <p className="text-xs text-muted mt-1">
                  {ex.artists} artist{ex.artists > 1 ? "s" : ""}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-muted mb-2">One-time setup: $149 &middot; 14-day free trial</p>
            <p className="text-xs text-muted">No lock-in. Cancel anytime.</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-surface border border-border p-8"
        >
          <h3 className="text-xl font-bold text-foreground mb-6 text-center">Everything included in every plan</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ALL_FEATURES.map((feature) => (
              <div key={feature} className="flex items-start gap-2 text-sm text-muted">
                <svg className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------
   FAQ
--------------------------------------------- */
function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section>
      <SectionHeader
        label="FAQ"
        title="Common questions"
        description="Got another question? Reach out on WhatsApp."
      />

      <div className="max-w-3xl mx-auto space-y-3">
        {FAQ_ITEMS.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl bg-surface border border-border overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="text-sm font-semibold text-foreground pr-4">{item.q}</span>
              <svg
                className={`w-5 h-5 text-muted shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {open === i && (
              <div className="px-5 pb-5">
                <p className="text-sm text-muted leading-relaxed">{item.a}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------------------------
   CONTACT FORM
--------------------------------------------- */
function ContactForm() {
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", company: "", phone: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="demo" className="animated-gradient">
      <div className="max-w-2xl mx-auto">
        <SectionHeader
          label="Free demo"
          title="See InkAgent in action"
          description="Fill out the form and we'll set up a personalized demo for your studio in 48 hours."
        />

        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-10 rounded-2xl bg-surface border border-emerald-500/30"
          >
            <svg className="w-16 h-16 text-emerald-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-2xl font-bold text-foreground mb-2">Request received!</h3>
            <p className="text-muted">We&apos;ll get back to you within 24 hours.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-8 rounded-2xl bg-surface border border-border">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm focus:outline-none focus:border-amber-500/50"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Studio / Company</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm focus:outline-none focus:border-amber-500/50"
                  placeholder="Your studio name"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Email *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm focus:outline-none focus:border-amber-500/50"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm focus:outline-none focus:border-amber-500/50"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Message *</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm focus:outline-none focus:border-amber-500/50 resize-none"
                placeholder="Tell us about your studio: how many artists, current booking process, what channels you use..."
              />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Request free demo"}
            </Button>
            <p className="text-xs text-muted text-center">
              No credit card required &middot; We&apos;ll reply within 24h
            </p>
          </form>
        )}
      </div>
    </Section>
  );
}

/* ---------------------------------------------
   CTA FINAL
--------------------------------------------- */
function CtaSection() {
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            Stop losing clients.{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Start today.
            </span>
          </h2>
          <p className="text-lg text-muted mb-8 leading-relaxed">
            14-day free trial. Setup in 48 hours. No lock-in.
            If it&apos;s not for you, cancel and you&apos;re done.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="#demo" size="lg">
              Request a free demo
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
            <Button href="#pricing" variant="outline" size="lg">
              See pricing
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted">
            Prefer to talk? Email us at{" "}
            <a href={`mailto:${SITE.email}`} className="text-amber-400 hover:underline">
              {SITE.email}
            </a>
          </p>
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------
   PAGE
--------------------------------------------- */
export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorks />
      <WhatsAppDemo />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <ContactForm />
      <CtaSection />
    </>
  );
}
