import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const features = [
  {
    icon: Search,
    title: "Opportunities in one place",
    text: "Find job and internship announcements without checking many different platforms.",
  },
  {
    icon: Smartphone,
    title: "Simple mobile experience",
    text: "Browse a clean, scrollable feed designed for quick job discovery.",
  },
  {
    icon: ShieldCheck,
    title: "Easy access",
    text: "Explore available postings without creating an account or signing in.",
  },
];

export default function Home() {
  const apkUrl = import.meta.env.VITE_ANDROID_APK_URL;
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <section className="overflow-hidden bg-gradient-to-br from-teal-50 via-white to-emerald-50">
          <div className="page-shell grid min-h-[590px] items-center gap-12 py-20 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-4 py-2 text-sm font-semibold text-teal-800">
                <Sparkles size={16} /> Your next opportunity starts here
              </div>
              <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-6xl">
                Discover opportunities.{" "}
                <span className="text-teal-700">Move forward.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                JobPulse brings job and internship announcements together in one
                convenient place, helping you spend less time searching and more
                time planning your next step.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={apkUrl || "#download"} className="btn-primary">
                  <Download size={18} /> Download the App
                </a>
                <a href="#about" className="btn-secondary">
                  Explore JobPulse <ArrowRight size={16} />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-teal-700" /> No user
                  registration
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-teal-700" /> Jobs and
                  internships
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-5 rounded-[40px] bg-teal-100/70 blur-2xl" />
              <div className="relative mx-auto max-w-md rounded-[30px] border border-teal-100 bg-white p-5 shadow-2xl shadow-teal-900/10">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="font-black text-slate-900">
                    JobPulse <span className="text-teal-700">Feed</span>
                  </div>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                    Latest
                  </span>
                </div>
                {[
                  [
                    "Frontend Developer",
                    "Job",
                    "Explore a new opportunity to grow your skills.",
                  ],
                  [
                    "Graphic Design Intern",
                    "Internship",
                    "Build experience while working with a creative team.",
                  ],
                  [
                    "Customer Support Officer",
                    "Job",
                    "A new role is available for motivated candidates.",
                  ],
                ].map(([title, type, description]) => (
                  <div
                    key={title}
                    className="mt-4 rounded-2xl border border-slate-100 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-bold text-slate-900">{title}</span>
                      <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                        {type}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {description}
                    </p>
                    <div className="mt-3 h-2 w-24 rounded-full bg-slate-100" />
                  </div>
                ))}
                <div className="mt-5 rounded-xl bg-teal-700 px-4 py-3 text-center text-sm font-bold text-white">
                  Opportunities made simple
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="page-shell py-24 text-center">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-teal-700">
            About JobPulse
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            A centralized platform for discovering opportunities
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600">
            JobPulse helps people discover job opportunities from a single place
            instead of searching through multiple websites, social media
            platforms, and messaging groups.
          </p>
        </section>

        <section id="features" className="bg-slate-50 py-24">
          <div className="page-shell">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[.2em] text-teal-700">
                Why JobPulse
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                Everything you need to discover jobs
              </h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {features.map(({ icon: Icon, title, text }) => (
                <article key={title} className="card p-7">
                  <div className="inline-flex rounded-2xl bg-teal-50 p-3 text-teal-800">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-shell py-24">
          <div className="rounded-[30px] bg-teal-800 px-7 py-14 text-center text-white sm:px-14">
            <BriefcaseBusiness className="mx-auto" size={38} />
            <h2 className="mt-5 text-3xl font-black">How JobPulse works</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-teal-50">
              Administrators publish job and internship announcements through
              the JobPulse portal. Users browse the latest postings in the
              mobile application—no account required.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
              <span className="rounded-full bg-white/10 px-4 py-2">
                1. Jobs are published
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2">
                2. Open the mobile app
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2">
                3. Explore opportunities
              </span>
            </div>
          </div>
        </section>

        <section id="download" className="bg-emerald-50 py-20">
          <div className="page-shell text-center">
            <h2 className="text-3xl font-black text-slate-950">
              Take JobPulse with you
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
              Download the Android application to browse the latest job and
              internship postings.
            </p>
            {apkUrl ? (
              <a href={apkUrl} className="btn-primary mt-7">
                <Download size={18} /> Download Android APK
              </a>
            ) : (
              <p className="mt-7 inline-flex rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-900">
                Android APK will be available here soon.
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
