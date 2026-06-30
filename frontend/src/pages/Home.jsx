import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  FileText, Sparkles, Share2, Palette, Download, 
  ArrowRight, ShieldCheck, Zap, Star
} from 'lucide-react';

export default function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-[calc(100vh-76px)] bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between overflow-hidden relative transition-colors duration-200">
      
      {/* Decorative Gradient Meshes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 dark:bg-blue-500/5 rounded-full blur-[120px] pointer-events-none -mr-40 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 dark:bg-purple-500/5 rounded-full blur-[120px] pointer-events-none -ml-40 -mb-20"></div>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Grid: Value Prop */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={12} />
            <span>AI-Driven Resume System</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-slate-900 dark:text-white">
            Build a resume that stands out in{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              minutes.
            </span>
          </h1>

          <p className="text-md sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Create beautiful, ATS-compliant, high-converting resumes tailored to your next target role. Export instantly as a PDF or share online.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            {user ? (
              <Link
                to="/dashboard"
                className="flex items-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 hover:scale-[1.02] active:scale-95 transition-all text-sm w-full sm:w-auto justify-center"
              >
                <span>Go to Dashboard</span>
                <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="flex items-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 hover:scale-[1.02] active:scale-95 transition-all text-sm w-full sm:w-auto justify-center"
                >
                  <span>Build For Free</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/login"
                  className="flex items-center justify-center px-6 py-3.5 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-xl font-bold text-sm hover:scale-[1.02] active:scale-95 transition-all w-full sm:w-auto"
                >
                  <span>Log In</span>
                </Link>
              </>
            )}
          </div>

          {/* Social Proof */}
          <div className="pt-8 border-t border-slate-200/50 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 font-semibold uppercase tracking-wider">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-950 flex items-center justify-center text-[10px] font-bold text-slate-700 dark:text-slate-400">
                  U{i}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span>Trusted by 10,000+ candidates</span>
            </div>
          </div>

        </div>

        {/* Right Grid: Decorative Graphic Preview */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          
          <div className="w-full max-w-[360px] glass-panel border border-slate-200/80 dark:border-slate-850/80 bg-white/70 dark:bg-slate-900/60 rounded-3xl p-6 shadow-2xl relative rotate-3 hover:rotate-0 transition-transform duration-500 group">
            {/* Visual template mock card */}
            <div className="h-4 w-1/3 bg-blue-500/10 dark:bg-blue-500/20 rounded mb-4"></div>
            <div className="h-8 w-2/3 bg-slate-200 dark:bg-slate-800 rounded mb-6"></div>
            
            <div className="space-y-4">
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                <div className="h-3 w-1/4 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                <div className="h-6 w-full bg-slate-100 dark:bg-slate-950 rounded"></div>
              </div>
              
              <div>
                <div className="h-3 w-1/4 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                <div className="h-10 w-full bg-slate-100 dark:bg-slate-950 rounded"></div>
              </div>
            </div>

            {/* Float details indicator */}
            <div className="absolute -top-4 -left-6 bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-[10px] font-black uppercase tracking-wider px-3.5 py-2 rounded-xl shadow-lg border border-slate-800 dark:border-slate-100 -rotate-6 flex items-center gap-1.5">
              <Palette size={12} className="text-indigo-600" />
              <span>4 Customizable Styles</span>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-2 rounded-xl shadow-lg hover:scale-105 transition-all flex items-center gap-1.5">
              <Download size={12} fill="currentColor" />
              <span>Instant PDF</span>
            </div>
          </div>

        </div>

      </main>

      {/* Feature Grid Banner */}
      <section className="bg-slate-100 dark:bg-slate-900/50 border-t border-slate-200/50 dark:border-slate-800/80 px-6 py-12 relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex space-x-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 flex-shrink-0">
              <Palette size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Professional Templates</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Handcrafted layouts conforming to industry standards. Tailor colors and layout styles in seconds.
              </p>
            </div>
          </div>

          <div className="flex space-x-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 flex-shrink-0">
              <Zap size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Real-time Live Preview</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Watch your resume adapt as you type. Real-time preview adjusts sizes and spacing automatically.
              </p>
            </div>
          </div>

          <div className="flex space-x-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 flex-shrink-0">
              <Share2 size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Private Sharing Links</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Copy secure URLs to share your active resume online with potential recruiters and employers.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200/20 dark:border-slate-800/50 text-center text-xs text-slate-500 dark:text-slate-500">
        © 2026 ResumeCraft. Designed for ultimate careers success.
      </footer>

    </div>
  );
}
