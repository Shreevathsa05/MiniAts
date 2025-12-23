"use client";

import Link from "next/link";
import { Briefcase, Users, BarChart3, Target, Zap, ChevronRight, LayoutGrid } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900 font-sans selection:bg-blue-100">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <Zap size={16} className="text-white fill-current" />
            </div>
            <span className="font-bold tracking-tight text-lg">HireRank</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="/recruiter" className="hover:text-slate-900 transition-colors">Job Board</Link>
            <Link href="/candidate" className="hover:text-slate-900 transition-colors">Talent Pool</Link>
            <Link 
              href="/recruiter" 
              className="bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-all shadow-sm"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold mb-8 uppercase tracking-wider">
            <Target size={14} className="text-blue-600" />
            Deterministic Matchmaking
          </div>
          
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Filter candidates with <br />
            <span className="text-slate-400">mathematical precision.</span>
          </h2>

          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-12 leading-relaxed">
            Eliminate bias and manual sorting. Define your ideal profile once and let 
            HireRank compute the perfect fit across your entire talent pool.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/recruiter"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-slate-200"
            >
              Configure Job Description <ChevronRight size={18} />
            </Link>
            <Link
              href="/candidate"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm"
            >
              Browse Candidates
            </Link>
          </div>
        </div>
        
        {/* Subtle Decorative Background Element */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50" />
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="group space-y-6">
            <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-sm group-hover:border-blue-500 group-hover:text-blue-500 transition-all">
              <Briefcase size={24} />
            </div>
            <h3 className="text-xl font-bold">Job Management</h3>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li className="flex gap-2 items-start opacity-80">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400" />
                Dynamic weight configuration per role
              </li>
              <li className="flex gap-2 items-start opacity-80">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400" />
                Required vs. Preferred skill tagging
              </li>
              <li className="flex gap-2 items-start opacity-80">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400" />
                Budget & Location parameters
              </li>
            </ul>
          </div>

          <div className="group space-y-6">
            <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-sm group-hover:border-blue-500 group-hover:text-blue-500 transition-all">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-bold">Talent Inventory</h3>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li className="flex gap-2 items-start opacity-80">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400" />
                Unified candidate profile indexing
              </li>
              <li className="flex gap-2 items-start opacity-80">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400" />
                Resume text storage for semantic search
              </li>
              <li className="flex gap-2 items-start opacity-80">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400" />
                Historical data tracking
              </li>
            </ul>
          </div>

          <div className="group space-y-6">
            <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-sm group-hover:border-blue-500 group-hover:text-blue-500 transition-all">
              <BarChart3 size={24} />
            </div>
            <h3 className="text-xl font-bold">Ranking Engine</h3>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li className="flex gap-2 items-start opacity-80">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400" />
                Hard-filter constraints for Exp & Loc
              </li>
              <li className="flex gap-2 items-start opacity-80">
                <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-400" />
                Explainable match scoring summaries
              </li>
              <li className="flex gap-2 items-start opacity-80 italic">
                <code className="bg-slate-100 text-[11px] px-1.5 py-0.5 rounded">/find/[id]</code> dynamic routing
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Logic Card */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="bg-slate-900 rounded-[32px] p-8 md:p-16 text-white overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold tracking-tight">System Core Logic</h3>
              <p className="text-slate-400 leading-relaxed">
                Our ranking algorithm ensures that high-priority "Required Skills" 
                carry the significant majority of weight, while preferred skills 
                and total experience act as modifiers to break ties.
              </p>
              <div className="flex items-center gap-4 text-sm font-mono text-blue-400">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                Normalizing output to [0...100]
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 font-mono text-sm leading-loose text-blue-200 shadow-2xl">
              <div className="flex gap-1.5 mb-4 opacity-50">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div>Final Score = </div>
              <div className="pl-4 text-white">
                (ReqSkillMatch × <span className="text-blue-400">Wr</span>) +
              </div>
              <div className="pl-4 text-white">
                (PrefSkillMatch × <span className="text-blue-400">Wp</span>) +
              </div>
              <div className="pl-4 text-white">
                (ExperienceMatch × <span className="text-blue-400">We</span>)
              </div>
            </div>
          </div>
          
          {/* Background Pattern */}
          <LayoutGrid className="absolute top-0 right-0 opacity-5 text-white w-96 h-96 -translate-y-1/2 translate-x-1/4" />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50 grayscale">
            <div className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center">
              <Zap size={12} className="text-white fill-current" />
            </div>
            <span className="font-bold tracking-tight text-sm">HireRank</span>
          </div>
          
          <div className="text-sm text-slate-500 flex gap-4">
            <span>Next.js 15</span>
            <span>Tailwind CSS</span>
            <span>MongoDB</span>
          </div>
          
          <div className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} Candidate Ranking System
          </div>
        </div>
      </footer>
    </main>
  );
}