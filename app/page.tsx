"use client";

import { useState } from "react";
import {
  Brain,
  CheckSquare,
  Heart,
  Calendar,
  BookOpen,
  Users,
  MessageSquare,
  ArrowRight,
  Check,
  Pencil,
  Search,
  BarChart2,
  Zap,
  ChevronDown,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface FormState {
  email: string;
  setEmail: (v: string) => void;
  status: "idle" | "loading" | "success" | "error";
  error: string;
  onSubmit: (e: React.FormEvent) => Promise<void>;
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || status === "loading") return;
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setError(data.error ?? "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  }

  const form: FormState = { email, setEmail, status, error, onSubmit: handleSubmit };

  return (
    <div className="min-h-screen font-sans" style={{ background: "#eeebe4", color: "#1a1a1a" }}>
      <Navbar form={form} />
      <HeroSection form={form} />
      <CapabilitiesStrip />
      <ProductMockup />
      <FeaturesSection />
      <CommandsSection />
      <WaitlistSection form={form} />
      <Footer />
    </div>
  );
}

// ─── Navbar ────────────────────────────────────────────────────────────────────

function Navbar({ form }: { form: FormState }) {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{ background: "rgba(238,235,228,0.85)", backdropFilter: "blur(16px)", borderColor: "rgba(0,0,0,0.07)" }}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}
          >
            <Brain size={14} className="text-white" />
          </div>
          <span className="font-bold text-[16px] tracking-tight">OmniKnow</span>
        </div>

        {/* Center links */}
        <div className="hidden md:flex items-center gap-7">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
          >
            Products <ChevronDown size={13} />
          </button>
          {["Features", "How it works"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              className="text-sm text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
            >
              {l}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
          className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white cursor-pointer transition-opacity hover:opacity-80"
          style={{ background: "#1a1a1a" }}
        >
          Get early access
          <ArrowRight size={13} />
        </button>
      </div>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────

function HeroSection({ form }: { form: FormState }) {
  return (
    <section className="pt-20 pb-14 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        {/* Headline */}
        <h1
          className="font-serif font-bold tracking-tight mb-5 leading-[1.08]"
          style={{ fontSize: "clamp(2.6rem, 6vw, 4.5rem)", letterSpacing: "-0.02em" }}
        >
          Your AI second brain,
          <br />
          for everything.
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-stone-500 max-w-xl mx-auto mb-10 leading-relaxed">
          Log tasks, track wellness, journal your day — just chat naturally with{" "}
          <span className="font-semibold" style={{ color: "#f97316" }}>@commands</span>.
          OmniKnow organizes your life so you never lose a thought.
        </p>

        {/* Email + CTA */}
        <HeroEmailForm form={form} />

        {/* Social proof */}
        <p className="mt-5 text-xs text-stone-400">
          Joined by <span className="font-semibold text-stone-600">247+</span> people already on the waitlist · Free during beta
        </p>
      </div>
    </section>
  );
}

function HeroEmailForm({ form }: { form: FormState }) {
  const { email, setEmail, status, error, onSubmit } = form;

  if (status === "success") {
    return (
      <div
        className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium"
        style={{ background: "#dcfce7", color: "#15803d", border: "1px solid #86efac" }}
      >
        <Check size={15} />
        You&apos;re on the list! We&apos;ll be in touch.
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col sm:flex-row items-center gap-3 justify-center max-w-sm mx-auto"
    >
      <div className="flex-1 w-full">
        <label htmlFor="email-hero" className="sr-only">Email address</label>
        <input
          id="email-hero"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 rounded-full text-sm focus:outline-none transition-all"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(0,0,0,0.12)",
            color: "#1a1a1a",
          }}
          onFocus={(e) => (e.currentTarget.style.border = "1px solid rgba(249,115,22,0.5)")}
          onBlur={(e) => (e.currentTarget.style.border = "1px solid rgba(0,0,0,0.12)")}
        />
        {status === "error" && error && (
          <p className="mt-2 text-xs text-red-500">{error}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={status === "loading" || !email.trim()}
        className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-50 whitespace-nowrap"
        style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}
      >
        {status === "loading" ? (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          "Get early access"
        )}
      </button>
    </form>
  );
}

// ─── Capabilities Strip ────────────────────────────────────────────────────────

const CAPS = [
  { icon: Pencil, label: "Capture", sub: "Log anything, instantly" },
  { icon: Brain, label: "Understand", sub: "AI structures your data" },
  { icon: BarChart2, label: "Track", sub: "Your health & tasks" },
  { icon: Search, label: "Recall", sub: "Find anything, anytime" },
];

function CapabilitiesStrip() {
  return (
    <section
      className="py-10 px-6 border-y"
      style={{ borderColor: "rgba(0,0,0,0.07)", background: "rgba(255,255,255,0.25)" }}
    >
      <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {CAPS.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="flex flex-col items-center gap-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.06)" }}
              >
                <Icon size={18} className="text-stone-700" strokeWidth={1.5} />
              </div>
              <p className="font-bold text-sm text-stone-900">{c.label}</p>
              <p className="text-xs text-stone-400 leading-snug">{c.sub}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── Product Mockup ────────────────────────────────────────────────────────────

const CHAT_PREVIEW = [
  { role: "user", text: "@task Prepare Q2 report by Friday, high priority" },
  { role: "ai", text: "✓ Task created · \"Prepare Q2 report\" · Due Friday · High priority" },
  { role: "user", text: "@food Breakfast: oatmeal with berries and black coffee" },
  { role: "ai", text: "✓ Logged breakfast · ~310 kcal · Fiber-rich start!" },
  { role: "user", text: "@water 500ml after workout" },
  { role: "ai", text: "✓ 500ml logged · Daily total: 1.5L of 2.5L goal" },
];

function ProductMockup() {
  return (
    <section className="py-16 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Browser shell */}
        <div
          className="rounded-2xl overflow-hidden shadow-2xl"
          style={{ border: "1px solid rgba(0,0,0,0.1)", background: "#fff" }}
        >
          {/* Browser chrome */}
          <div
            className="flex items-center gap-2 px-4 py-3 border-b"
            style={{ background: "#f5f5f5", borderColor: "rgba(0,0,0,0.08)" }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div
              className="flex-1 mx-4 px-3 py-1 rounded-md text-xs text-stone-400 text-center"
              style={{ background: "#ebebeb" }}
            >
              app.omniknow.com/assistant
            </div>
          </div>

          {/* App shell */}
          <div className="flex h-[420px]">
            {/* Sidebar */}
            <div
              className="hidden md:flex flex-col w-48 border-r py-4 gap-1 flex-shrink-0"
              style={{ background: "#fafafa", borderColor: "rgba(0,0,0,0.06)" }}
            >
              <div className="px-4 py-2 flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-md flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
                >
                  <Brain size={12} className="text-white" />
                </div>
                <span className="text-xs font-bold text-stone-800">OmniKnow</span>
              </div>
              <div className="mt-2 px-2 space-y-0.5">
                {[
                  { icon: MessageSquare, label: "Chat", active: true },
                  { icon: CheckSquare, label: "Tasks" },
                  { icon: Heart, label: "Wellness" },
                  { icon: Calendar, label: "Calendar" },
                  { icon: BookOpen, label: "Diary" },
                  { icon: Users, label: "People" },
                ].map(({ icon: Icon, label, active }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs cursor-default"
                    style={{
                      background: active ? "rgba(249,115,22,0.08)" : "transparent",
                      color: active ? "#f97316" : "#6b7280",
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    <Icon size={13} strokeWidth={active ? 2.2 : 1.6} />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Chat pane */}
            <div className="flex-1 flex flex-col">
              {/* Chat header */}
              <div
                className="px-5 py-3 border-b flex items-center gap-2"
                style={{ borderColor: "rgba(0,0,0,0.06)" }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
                >
                  <Brain size={12} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-stone-800">AI Assistant</span>
                <span className="ml-auto text-xs text-stone-400">Today</span>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                {CHAT_PREVIEW.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "ai" && (
                      <div
                        className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
                      >
                        <Brain size={11} className="text-white" />
                      </div>
                    )}
                    <div
                      className="max-w-[72%] px-3.5 py-2 rounded-2xl text-xs leading-relaxed"
                      style={
                        msg.role === "user"
                          ? { background: "#f97316", color: "#fff", borderBottomRightRadius: 4 }
                          : { background: "#f1f0ee", color: "#374151", borderBottomLeftRadius: 4 }
                      }
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input bar */}
              <div
                className="px-4 py-3 border-t flex items-center gap-2"
                style={{ borderColor: "rgba(0,0,0,0.06)" }}
              >
                <div
                  className="flex-1 px-4 py-2 rounded-full text-xs text-stone-400"
                  style={{ background: "#f5f4f2", border: "1px solid rgba(0,0,0,0.08)" }}
                >
                  Type @task, @food, @diary...
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center cursor-default"
                  style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
                >
                  <ArrowRight size={13} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating label */}
        <p className="text-center text-xs text-stone-400 mt-5">
          Everything captured in one place — no forms, no manual entry.
        </p>
      </div>
    </section>
  );
}

// ─── Features ──────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: MessageSquare,
    title: "AI Chat Interface",
    desc: "Talk to OmniKnow like a friend. Use @commands to log anything — the AI extracts structure from your words instantly.",
  },
  {
    icon: CheckSquare,
    title: "Smart Task Extraction",
    desc: "Mention something to do and a task is created automatically — with priority, due date, and context attached.",
  },
  {
    icon: Heart,
    title: "Wellness Tracking",
    desc: "Log meals, water, weight, symptoms, and medications by chatting. Get a complete picture of your health over time.",
  },
  {
    icon: Calendar,
    title: "Calendar & Events",
    desc: "All tasks and events in a single calendar view. Automatic reminders for what's coming due.",
  },
  {
    icon: BookOpen,
    title: "Daily Diary",
    desc: "Capture thoughts, wins, and reflections. Build a searchable, private archive of your days. Coming soon.",
    soon: true,
  },
  {
    icon: Users,
    title: "People & CRM",
    desc: "Track relationships, notes, and follow-ups. Your personal relationship memory. Coming soon.",
    soon: true,
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14 max-w-xl">
          <h2
            className="font-serif font-bold tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}
          >
            One app for your entire life
          </h2>
          <p className="text-stone-500 text-base leading-relaxed">
            Stop juggling a dozen tools. OmniKnow is your single source of truth — for work, health, and everything in between.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(0,0,0,0.07)" }}>
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="p-7 relative" style={{ background: "#eeebe4" }}>
                {f.soon && (
                  <span
                    className="absolute top-5 right-5 text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{ background: "rgba(0,0,0,0.06)", color: "#9ca3af" }}
                  >
                    Soon
                  </span>
                )}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(0,0,0,0.06)" }}
                >
                  <Icon size={17} className="text-stone-700" strokeWidth={1.6} />
                </div>
                <h3 className="font-bold text-base mb-2 text-stone-900">{f.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Commands Section ──────────────────────────────────────────────────────────

const COMMANDS = [
  { tag: "@task", desc: "Tasks & to-dos", color: "#16a34a" },
  { tag: "@food", desc: "Food diary", color: "#ea580c" },
  { tag: "@water", desc: "Water intake", color: "#0891b2" },
  { tag: "@weight", desc: "Weight log", color: "#0284c7" },
  { tag: "@diary", desc: "Daily journal", color: "#2563eb" },
  { tag: "@symptom", desc: "Symptoms", color: "#ca8a04" },
  { tag: "@medication", desc: "Medications", color: "#d97706" },
  { tag: "@mood", desc: "Mood tracking", color: "#8b5cf6" },
  { tag: "@meeting", desc: "1-on-1 notes", color: "#db2777" },
  { tag: "@note", desc: "Quick notes", color: "#6b7280" },
  { tag: "@idea", desc: "Ideas", color: "#9333ea" },
  { tag: "@persona", desc: "People CRM", color: "#e11d48" },
];

function CommandsSection() {
  return (
    <section
      className="py-20 px-6"
      style={{ background: "rgba(0,0,0,0.03)", borderTop: "1px solid rgba(0,0,0,0.06)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end gap-8 mb-10">
          <div className="flex-1">
            <h2
              className="font-serif font-bold tracking-tight mb-3"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", letterSpacing: "-0.025em" }}
            >
              One @command for everything
            </h2>
            <p className="text-stone-500 text-base">
              No forms. No dropdowns. Just type naturally — OmniKnow does the rest.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-stone-500">
            <Zap size={15} className="text-stone-400" />
            12 built-in commands
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {COMMANDS.map((cmd) => (
            <div
              key={cmd.tag}
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl"
              style={{ background: "rgba(255,255,255,0.6)", border: "1px solid rgba(0,0,0,0.08)" }}
            >
              <span className="text-sm font-bold font-mono" style={{ color: cmd.color }}>
                {cmd.tag}
              </span>
              <span className="text-xs text-stone-500 truncate">{cmd.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Waitlist ──────────────────────────────────────────────────────────────────

function WaitlistSection({ form }: { form: FormState }) {
  const { email, setEmail, status, error, onSubmit } = form;

  return (
    <section id="waitlist" className="py-28 px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <h2
          className="font-serif font-bold tracking-tight mb-5"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)", letterSpacing: "-0.03em" }}
        >
          Be the first to try it.
        </h2>
        <p className="text-stone-500 text-lg mb-10 leading-relaxed">
          OmniKnow is in private beta. Join the waitlist and we&apos;ll notify you
          the moment a spot opens up.
        </p>

        {status === "success" ? (
          <div
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold"
            style={{ background: "#dcfce7", color: "#15803d", border: "1px solid #86efac" }}
          >
            <Check size={15} />
            You&apos;re on the list! We&apos;ll be in touch soon.
          </div>
        ) : (
          <>
            <form
              onSubmit={onSubmit}
              className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto"
            >
              <div className="flex-1">
                <label htmlFor="email-waitlist" className="sr-only">Email address</label>
                <input
                  id="email-waitlist"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-5 py-3.5 rounded-full text-sm focus:outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.8)",
                    border: "1px solid rgba(0,0,0,0.12)",
                    color: "#1a1a1a",
                  }}
                  onFocus={(e) => (e.currentTarget.style.border = "1px solid rgba(249,115,22,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.border = "1px solid rgba(0,0,0,0.12)")}
                />
                {status === "error" && error && (
                  <p className="mt-2 text-xs text-red-500">{error}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={status === "loading" || !email.trim()}
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-40 whitespace-nowrap"
                style={{ background: "#1a1a1a" }}
              >
                {status === "loading" ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "Join the waitlist"
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-6 text-xs text-stone-400">
              {[
                { icon: Check, text: "No spam, ever" },
                { icon: Check, text: "Free during beta" },
                { icon: Check, text: "Cancel anytime" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5">
                  <Icon size={11} />
                  {text}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      className="py-8 px-6 border-t"
      style={{ borderColor: "rgba(0,0,0,0.07)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
          >
            <Brain size={12} className="text-white" />
          </div>
          <span className="text-sm font-bold text-stone-600">OmniKnow</span>
        </div>

        <p className="text-xs text-stone-400">
          © {new Date().getFullYear()} OmniKnow. Your personal AI second brain.
        </p>

        <div className="flex gap-5">
          <a href="#" className="text-xs text-stone-400 hover:text-stone-700 transition-colors">Privacy</a>
          <a href="#" className="text-xs text-stone-400 hover:text-stone-700 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
