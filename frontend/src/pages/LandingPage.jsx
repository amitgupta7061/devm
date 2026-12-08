import React, { useState, useEffect } from 'react';
import {
  Building2,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  Wrench,
  Activity,
  GitBranch,
  CheckCircle2,
  Menu,
  X,
  Server,
  Cloud,
  Box,
  Terminal,
  Clock
} from 'lucide-react';

export default function LandingPage({ onGoToLogin, onGoToRegister, onDirectDemoLogin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
  const nagiosUrl = `http://${currentHost}:8085`;
  const jenkinsUrl = `http://${currentHost}:8080`;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const timelineSteps = [
    {
      num: '01',
      title: 'Submit & Track',
      desc: 'Students report Wi-Fi, laboratory, classroom, or electrical issues in seconds with priority tags and real-time status tracking.',
      icon: Clock,
      accent: 'text-rose-500',
      bgTint: 'bg-rose-50 border-rose-100 text-rose-600'
    },
    {
      num: '02',
      title: 'Coordinate & Assign',
      desc: 'Campus administrators review incoming tickets, adjust urgency, and dispatch qualified maintenance staff with a single click.',
      icon: ShieldCheck,
      accent: 'text-violet-600',
      bgTint: 'bg-violet-50 border-violet-100 text-violet-600'
    },
    {
      num: '03',
      title: 'Resolve & Verify',
      desc: 'Field technicians update progress from Pending to In Progress and Resolved, attaching verified resolution remarks for full accountability.',
      icon: CheckCircle2,
      accent: 'text-indigo-600',
      bgTint: 'bg-indigo-50 border-indigo-100 text-indigo-600'
    },
    {
      num: '04',
      title: 'Automate & Monitor',
      desc: 'Containerized with multi-stage Docker on AWS EC2, automated via Terraform, Puppet & Jenkins CI/CD, and monitored 24/7 by Nagios Core.',
      icon: Activity,
      accent: 'text-emerald-600',
      bgTint: 'bg-emerald-50 border-emerald-100 text-emerald-600'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-violet-600 selection:text-white">
      {/* ===================== CLEAN WHITE NAVBAR ===================== */}
      <nav className="border-b border-slate-100 bg-white/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-violet-600 flex items-center justify-center shadow-sm shadow-violet-600/20">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-lg tracking-tight text-slate-900">
              SMART<span className="text-violet-600">CAMPUS</span>
            </span>
          </div>

          {/* Desktop Center Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-500">
            <a href="#workflow" className="hover:text-violet-600 transition">How It Works</a>
            <a href="#portals" className="hover:text-violet-600 transition">Role Portals</a>
            <a href="#infrastructure" className="hover:text-violet-600 transition">DevOps Stack</a>
            <a
              href={nagiosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-600 transition flex items-center gap-1"
            >
              <span>Nagios</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">:8085</span>
            </a>
            <a
              href={jenkinsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-600 transition flex items-center gap-1"
            >
              <span>Jenkins</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200 font-bold">:8080</span>
            </a>
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={onGoToRegister}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-violet-600 transition"
            >
              Register
            </button>
            <button
              type="button"
              onClick={onGoToLogin}
              className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-sm shadow-violet-600/25 transition"
            >
              Login
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-lg bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
            <div className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
              <a href="#workflow" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-slate-50">How It Works</a>
              <a href="#portals" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-slate-50">Role Portals</a>
              <a href="#infrastructure" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-lg hover:bg-slate-50">DevOps Stack</a>
              <a href={nagiosUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg hover:bg-slate-50 text-emerald-700">Nagios Core (:8085)</a>
              <a href={jenkinsUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg hover:bg-slate-50 text-violet-700">Jenkins CI/CD (:8080)</a>
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onGoToLogin(); }}
                className="w-full py-2.5 rounded-lg bg-violet-600 text-white text-xs font-bold shadow-sm"
              >
                Login to Portal
              </button>
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onGoToRegister(); }}
                className="w-full py-2.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold"
              >
                Create Account
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ===================== HERO SECTION (PURE WHITE SPLIT) ===================== */}
      <section className="bg-white pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 border border-violet-100 text-[11px] font-bold text-violet-700">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
                <span>Automated DevOps Campus Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.12]">
                Welcome To <br />
                <span className="text-violet-600">SMART CAMPUS</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-lg">
                A clean, modern way to submit campus service requests, dispatch maintenance teams, and run automated DevOps pipelines &amp; infrastructure monitoring on AWS.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onGoToLogin}
                  className="px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-violet-600/20 transition flex items-center gap-2"
                >
                  <span>Open Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={nagiosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold border border-slate-200 transition flex items-center gap-2"
                >
                  <Activity className="w-4 h-4 text-emerald-600" />
                  <span>Nagios (:8085)</span>
                </a>
              </div>
            </div>

            {/* Right Clean Editorial Illustration Card */}
            <div className="lg:col-span-6">
              <div className="relative bg-gradient-to-br from-violet-50 via-indigo-50/60 to-rose-50/50 rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm">
                {/* Floating architectural preview cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center">
                      <Box className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-900">Docker Compose</div>
                    <div className="text-[11px] text-slate-500">Frontend, Backend, MongoDB, Nagios &amp; Jenkins</div>
                    <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Healthy
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-900">Nagios Core</div>
                    <div className="text-[11px] text-slate-500">Live host &amp; container telemetry on Port 8085</div>
                    <span className="inline-block text-[10px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full">
                      24/7 Active
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                      <GitBranch className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-900">Jenkins CI/CD</div>
                    <div className="text-[11px] text-slate-500">7-stage automated pipeline on Port 8080</div>
                    <span className="inline-block text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                      Automated
                    </span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                      <Cloud className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-900">AWS + Terraform</div>
                    <div className="text-[11px] text-slate-500">IaC provisioning &amp; Puppet configuration</div>
                    <span className="inline-block text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                      ap-south-1
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TIMELINE SECTION (SOFT LIGHT GRAY) ===================== */}
      <section id="workflow" className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              What Is It All About?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              A seamless workflow connecting campus operations with automated DevOps delivery.
            </p>
          </div>

          <div className="relative space-y-12">
            {/* Vertical center line on desktop */}
            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px border-l-2 border-dashed border-rose-200 -translate-x-1/2"></div>

            {timelineSteps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 1;
              return (
                <div key={step.num} className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  {/* Center Dot */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-rose-500 ring-4 ring-rose-100 z-10"></div>

                  {/* Text Column */}
                  <div className={`${isEven ? 'md:order-2 md:pl-10' : 'md:text-right md:pr-10'} space-y-2`}>
                    <div className={`text-sm font-black tracking-wider ${step.accent}`}>
                      {step.num}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Visual Card Column */}
                  <div className={`${isEven ? 'md:order-1 md:pr-10' : 'md:pl-10'}`}>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center flex-shrink-0 ${step.bgTint}`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-slate-900">Step {step.num}: {step.title}</div>
                        <div className="text-[11px] text-slate-400">Verified SmartCampus Workflow</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== 1-CLICK ROLE PORTALS (WHITE) ===================== */}
      <section id="portals" className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Instant Role Portals
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500">
              Select a role below for 1-click evaluation access—no manual typing required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => onDirectDemoLogin('student@lpu.in')}
              className="text-left bg-white hover:bg-violet-50/40 p-6 rounded-2xl border border-slate-200 hover:border-violet-300 shadow-sm transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-violet-700 transition">Student Portal</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Submit Wi-Fi, hostel, classroom &amp; lab complaints and track live resolution progress.
              </p>
              <div className="mt-4 text-xs font-bold text-violet-600 flex items-center gap-1">
                <span>Login as Student</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onDirectDemoLogin('admin@lpu.in')}
              className="text-left bg-white hover:bg-violet-50/40 p-6 rounded-2xl border border-slate-200 hover:border-violet-300 shadow-sm transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-violet-700 transition">Administrator</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                View campus analytics, prioritize tickets, manage staff accounts, and assign tasks.
              </p>
              <div className="mt-4 text-xs font-bold text-violet-600 flex items-center gap-1">
                <span>Login as Admin</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onDirectDemoLogin('staff@lpu.in')}
              className="text-left bg-white hover:bg-violet-50/40 p-6 rounded-2xl border border-slate-200 hover:border-violet-300 shadow-sm transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-violet-700 transition">Maintenance Staff</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Inspect assigned tasks, update work status, and submit resolution remarks.
              </p>
              <div className="mt-4 text-xs font-bold text-violet-600 flex items-center gap-1">
                <span>Login as Staff</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* ===================== DEVOPS INFRASTRUCTURE ACCESS (LIGHT GRAY) ===================== */}
      <section id="infrastructure" className="bg-slate-50 py-16 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <h3 className="text-xl font-bold text-slate-900">
                Dedicated DevOps Portals
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
                Access live Nagios Core infrastructure telemetry on port 8085 or Jenkins CI/CD pipelines on port 8080.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
              <a
                href={nagiosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition flex items-center gap-2"
              >
                <Activity className="w-4 h-4" />
                <span>Open Nagios (:8085)</span>
              </a>
              <a
                href={jenkinsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-sm transition flex items-center gap-2"
              >
                <GitBranch className="w-4 h-4" />
                <span>Open Jenkins (:8080)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CLEAN MULTI-COLUMN LIGHT FOOTER ===================== */}
      <footer className="bg-white border-t border-slate-100 py-12 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center text-white">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-sm text-slate-900">SMARTCAMPUS</span>
            </div>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              Smart Campus Service Management System powered by React, Node.js, MongoDB, Docker Compose, Terraform, Puppet, Jenkins, and Nagios Core.
            </p>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-slate-900">Application</div>
            <ul className="space-y-1.5">
              <li><button type="button" onClick={onGoToLogin} className="hover:text-violet-600 transition">Sign In</button></li>
              <li><button type="button" onClick={onGoToRegister} className="hover:text-violet-600 transition">Register</button></li>
              <li><a href="#workflow" className="hover:text-violet-600 transition">Workflow</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-slate-900">DevOps Services</div>
            <ul className="space-y-1.5">
              <li><a href={nagiosUrl} target="_blank" rel="noopener noreferrer" className="hover:text-violet-600 transition">Nagios Core (:8085)</a></li>
              <li><a href={jenkinsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-violet-600 transition">Jenkins CI/CD (:8080)</a></li>
              <li><span className="text-slate-400">AWS EC2 (ap-south-1)</span></li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>&copy; {new Date().getFullYear()} SmartCampus. All rights reserved.</span>
          <span>Containerized DevOps Architecture</span>
        </div>
      </footer>
    </div>
  );
}
