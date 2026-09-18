import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  ClipboardList,
  Facebook,
  Instagram,
  Linkedin,
  MessageSquareText,
  PartyPopper,
  ShieldCheck,
  Star,
  TrendingUp,
  Twitter,
  Zap,
} from "lucide-react";
import HeroSearch from "@/components/landing/HeroSearch";
import CategoryGrid from "@/components/landing/CategoryGrid";
import FaqTabs from "@/components/landing/FaqTabs";
import PhoneMockup from "@/components/landing/PhoneMockup";
import StoreBadges from "@/components/landing/StoreBadges";
import PricingPlans from "@/components/landing/PricingPlans";
import TutorialVideos from "@/components/landing/TutorialVideos";
import CartButton from "@/components/plans/CartButton";

export const metadata: Metadata = {
  title: "Quote Request — Find Services Without Hassle",
  description:
    "Post your request and receive competing quotes from verified professionals across Nigeria. Free to post, quotes in minutes.",
};

const HERO_WORKERS = [
  { src: "/images/worker_1.png", alt: "Painter with color swatches", rotate: "-rotate-6", offset: "translate-y-3" },
  { src: "/images/worker_2.png", alt: "Laundry professional", rotate: "rotate-3", offset: "-translate-y-1" },
  { src: "/images/worker_3.png", alt: "Cleaning professional", rotate: "-rotate-2", offset: "translate-y-2" },
  { src: "/images/worker_4.png", alt: "Business professional", rotate: "rotate-2", offset: "-translate-y-2" },
  { src: "/images/worker_5.png", alt: "Skilled professional at work", rotate: "-rotate-3", offset: "translate-y-1" },
  { src: "/images/worker_6.png", alt: "Vendor with tools", rotate: "rotate-6", offset: "translate-y-3" },
];

const HERO_CHIPS = [
  { label: "Food", category: "Food" },
  { label: "Agriculture", category: "Agriculture" },
  { label: "Tech", category: "Electronics" },
  { label: "Construction", category: "Constructions" },
  { label: "Interior", category: "Furniture" },
  { label: "Events", category: "Entertainment" },
  { label: "Healthcare", category: "Healthcare" },
  { label: "Fashion", category: "Fashion" },
  { label: "Finance", category: "Financial Services" },
];

const VENDOR_BENEFITS = [
  {
    icon: TrendingUp,
    title: "Qualified leads",
    body: "Real customers with real budgets send requests straight to you — no more waiting on referrals.",
  },
  {
    icon: Banknote,
    title: "You set your prices",
    body: "Quote every job on your own terms. You control your rates, your schedule, and the work you take.",
  },
  {
    icon: Star,
    title: "Build your reputation",
    body: "Ratings and reviews from completed jobs help you win repeat customers and stand out.",
  },
  {
    icon: MessageSquareText,
    title: "Close deals in-app",
    body: "Chat with customers, answer questions, and confirm details without leaving the platform.",
  },
];

const NAV_LINKS = [
  { label: "For customers", href: "#customers" },
  { label: "For vendors", href: "#vendors" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQs", href: "#faqs" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-brand-dark-blue">
      {/* ── Header ── */}
      <header className="sticky top-0 z-40 border-b border-brand-gray-100/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo-full.png"
              alt="Quote Request"
              width={182}
              height={96}
              priority
              className="h-10 w-auto"
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-gray-500 transition-colors hover:text-brand-dark-blue"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <CartButton href="/plans/cart" />
            <Link
              href="/request"
              className="hidden text-sm font-medium text-brand-gray-500 transition-colors hover:text-brand-dark-blue sm:inline-block"
            >
              Get a quote
            </Link>
            <Link
              href="/login"
              className="whitespace-nowrap rounded-full border border-brand-gray-100 px-5 py-2.5 text-sm font-semibold text-brand-dark-blue transition-colors hover:border-brand-dark-blue"
            >
              Sign in
            </Link>
            <Link
              href="/role-selector"
              className="whitespace-nowrap rounded-full bg-brand-green-500-alt px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-600"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f2f8dc_0%,#f8fbee_55%,#ffffff_100%)]">
        <div className="mx-auto w-full max-w-[1320px] px-4 pb-8 pt-8 text-center sm:px-6 lg:px-8 lg:pb-12 lg:pt-10">
          {/* Tilted photo strip */}
          <div className="flex justify-center gap-3 pb-10 pt-2 sm:gap-5 lg:gap-6">
            {HERO_WORKERS.map((worker, i) => (
              <div
                key={worker.src}
                className={`${worker.rotate} ${worker.offset} ${
                  i >= 4 ? "hidden lg:block" : i >= 3 ? "hidden sm:block" : ""
                } w-24 shrink-0 rounded-2xl bg-white p-1.5 shadow-[0_12px_30px_rgba(10,20,41,0.12)] sm:w-32 lg:w-36`}
              >
                <Image
                  src={worker.src}
                  alt={worker.alt}
                  width={280}
                  height={340}
                  priority={i < 3}
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
              </div>
            ))}
          </div>

          <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#fdf1e3] px-5 py-2.5 text-sm font-medium text-brand-dark-blue">
            <PartyPopper className="h-4 w-4 text-brand-orange-500" />
            From Request To Quote
          </p>

          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Find Services Without Hassle
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base text-brand-gray-600 sm:text-lg">
            Post your request and receive competing quotes from verified
            professionals across Nigeria. No stress, no guesswork.
          </p>

          <HeroSearch />

          <div className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2">
            {HERO_CHIPS.map((chip) => (
              <Link
                key={chip.label}
                href={`/category/${encodeURIComponent(chip.category)}`}
                className="rounded-full border border-brand-gray-100 bg-white px-5 py-2.5 text-sm font-medium text-brand-gray-600 transition-colors hover:border-brand-green-500 hover:text-brand-green-600"
              >
                {chip.label}
              </Link>
            ))}
            <a
              href="#categories"
              className="rounded-full border border-brand-gray-100 bg-white px-5 py-2.5 text-sm font-medium text-brand-gray-600 transition-colors hover:border-brand-green-500 hover:text-brand-green-600"
            >
              More →
            </a>
          </div>
        </div>
      </section>

      {/* ── Popular categories ── */}
      <CategoryGrid />

      {/* ── For customers ── */}
      <section id="customers" className="mx-auto w-full max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-green-600">
          For customers
        </p>

        {/* Feature blurbs */}
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: ClipboardList,
              text: "Post your request in under two minutes — it's free, always.",
            },
            {
              icon: Zap,
              text: "Verified vendors respond with competing quotes within 1–2 hours.",
            },
            {
              icon: MessageSquareText,
              text: "Compare offers side by side and chat before you decide.",
            },
            {
              icon: ShieldCheck,
              text: "Hire knowing every vendor is vetted and rated by real customers.",
            },
          ].map((item) => (
            <div key={item.text}>
              <item.icon className="h-6 w-6 text-brand-dark-blue" strokeWidth={1.5} />
              <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-brand-gray-600">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Statement panel with phone bleeding off the edge */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[2rem] bg-[#e7ebea] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex min-w-0 flex-col justify-between gap-10 p-8 sm:p-10 lg:py-14 lg:pl-12 lg:pr-8">
            <h2 className="max-w-xl text-2xl font-semibold leading-[1.2] tracking-tight sm:text-3xl lg:text-[2.25rem]">
              We bring vetted vendors, competing quotes, and secure chat into
              one simple app — no endless calls, no surprise charges.
            </h2>

            <div className="grid grid-cols-3 gap-4 border-y border-brand-dark-blue/10 py-6">
              {[
                { value: "10,000+", label: "Verified vendors" },
                { value: "1–2 hrs", label: "To your first quote" },
                { value: "Free", label: "To post a request" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-bold tracking-tight text-brand-dark-blue sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-brand-gray-600 sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-4 text-sm font-medium text-brand-gray-600">
                Get the full experience on our mobile app
              </p>
              <StoreBadges />
            </div>
          </div>

          <div className="relative flex min-w-0 items-end justify-center px-10 pt-4 lg:justify-end lg:pr-24">
            <div className="translate-y-12">
              <PhoneMockup>
                <video
                  src="/videos/app-preview.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              </PhoneMockup>
            </div>
          </div>
        </div>
      </section>

      {/* ── For vendors ── */}
      <section id="vendors" className="mx-auto w-full max-w-[1320px] px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-green-600">
          For vendors
        </p>

        {/* Benefit blurbs */}
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {VENDOR_BENEFITS.map((benefit) => (
            <div key={benefit.title}>
              <benefit.icon className="h-6 w-6 text-brand-dark-blue" strokeWidth={1.5} />
              <h3 className="mt-3.5 text-sm font-semibold text-brand-dark-blue">{benefit.title}</h3>
              <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-brand-gray-600">
                {benefit.body}
              </p>
            </div>
          ))}
        </div>

        {/* Statement panel */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 rounded-[2rem] bg-[#e7ebea] p-8 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
          <div className="min-w-0">
            <h2 className="max-w-xl text-2xl font-semibold leading-[1.2] tracking-tight sm:text-3xl lg:text-[2.25rem]">
              Get consistent jobs, without chasing clients.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-brand-gray-600 sm:text-base">
              You control your schedule. You set your rates. We connect you
              with customers who need your skills — fast payment, zero stress.
            </p>
            <Link
              href="/signup?role=vendor"
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-brand-green-500-alt px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-[1.02] hover:bg-brand-green-600"
            >
              Start earning with Quote Request
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Photo with a single floating card */}
          <div className="relative mx-auto w-full max-w-md min-w-0">
            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/worker_7.png"
                alt="Vendor at work"
                width={560}
                height={420}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Earnings */}
            <div className="absolute bottom-4 left-4 rounded-2xl bg-white p-4 shadow-[0_16px_40px_rgba(10,20,41,0.18)]">
              <p className="text-xs text-brand-gray-500">Earnings this week</p>
              <p className="mt-0.5 text-xl font-bold tracking-tight text-brand-dark-blue">
                ₦180,000.00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="mx-auto w-full max-w-[1320px] px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-green-600">
            Pricing
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Free for customers. Simple plans for vendors.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-brand-gray-600 sm:text-base">
            Posting a request is always free. Vendors pick a plan that matches
            how much work they want each month.
          </p>
        </div>

        <PricingPlans />

        <p className="mt-6 text-center text-xs text-brand-gray-500">
          Customers: your first 3 requests each month are free — a ₦300
          convenience fee applies per request afterwards.
        </p>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="mx-auto w-full max-w-[1320px] px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-green-600">
            Getting started
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            How Quote Request Works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-brand-gray-600 sm:text-base">
            For requesters and vendors — a quick walkthrough.
          </p>
        </div>

        <div className="mt-10">
          <TutorialVideos />
        </div>
      </section>

      {/* ── FAQs ── */}
      <section id="faqs" className="border-t border-brand-gray-100/70">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <FaqTabs />
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="mx-auto w-full max-w-[1320px] px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#006e21] px-6 py-12 text-center sm:rounded-[3rem] sm:px-16 sm:py-16">
          {/* Decorative circles */}
          <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-white/5" />

          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl sm:leading-[1.05]">
            Ready to get your first quote?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-snug text-white/80 sm:text-lg">
            Post a request in under two minutes and let verified vendors
            compete for your job.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/request"
              className="rounded-[2rem] bg-[#e6e6e6] px-9 py-4 text-base font-bold text-[#4e7100] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] transition-transform hover:scale-[1.02]"
            >
              Post a Request
            </Link>
            <Link
              href="/signup?role=vendor"
              className="rounded-[2rem] border border-white/20 bg-[#8cca00] px-9 py-4 text-base font-bold text-white transition-transform hover:scale-[1.02]"
            >
              Become a Vendor
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-10 lg:flex-row">
            <Link href="/" className="flex items-center self-start">
              <Image
                src="/images/logo-full.png"
                alt="Quote Request"
                width={182}
                height={96}
                className="h-11 w-auto"
              />
            </Link>

            <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 lg:gap-x-24">
              <div>
                <p className="text-sm uppercase tracking-wide text-[#6c727f]">Navigation</p>
                <ul className="mt-3 space-y-2 text-sm text-brand-dark-blue">
                  <li><a href="#" className="hover:text-brand-green-600">Food &amp; Drinks</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Events</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Business</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Services</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Marketplace</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Jobs</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Real Estate</a></li>
                </ul>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wide text-[#6c727f]">About</p>
                <ul className="mt-3 space-y-2 text-sm text-brand-dark-blue">
                  <li><a href="#" className="hover:text-brand-green-600">Who We Are</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Contact Us</a></li>
                  <li><a href="#faqs" className="hover:text-brand-green-600">FAQ&apos;s</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Terms Of Use</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Privacy Policy</a></li>
                </ul>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wide text-[#6c727f]">Stay Updated</p>
                <ul className="mt-3 space-y-2 text-sm text-brand-dark-blue">
                  <li><a href="#" className="hover:text-brand-green-600">Advertise</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Articles</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">CNTV</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Business Mixer</a></li>
                  <li><a href="#" className="hover:text-brand-green-600">Club Connect</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-gray-100 pt-7 sm:flex-row">
            <p className="text-sm text-brand-dark-blue">
              ©{new Date().getFullYear()} Quote Request — All Rights Reserved
            </p>
            <p className="text-sm text-brand-dark-blue">Made with ❤️ by Connectnigeria</p>
            <div className="flex gap-5">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Twitter, label: "Twitter" },
                { icon: Instagram, label: "Instagram" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="text-brand-dark-blue transition-colors hover:text-brand-green-600"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
