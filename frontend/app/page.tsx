'use client';

import Link from "next/link";
import { ArrowRight, Play, ShieldCheck, Zap, Search, Radio, Disc } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-neon-blue selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-red via-neon-green to-neon-blue animate-spin-slow blur-[2px] group-hover:blur-0 transition-all" />
            <span className="font-bold tracking-tight text-xl">CRATE</span>
          </div>

          <div className="flex items-center gap-8">
            <Link href="/login" className="text-sm text-neutral-400 hover:text-white transition-colors font-medium">
              LOG IN
            </Link>
            <Link
              href="/signup"
              className="relative px-6 py-2 group overflow-hidden rounded-full"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-neon-red via-neon-green to-neon-blue opacity-80 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 font-bold text-black text-sm tracking-wide">SIGN UP</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* RGB Glow Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-neon-red/20 via-neon-green/20 to-neon-blue/20 rounded-full blur-[120px] -z-10 animate-pulse" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-xs font-mono text-neutral-300 tracking-widest">SYSTEM ONLINE</span>
          </div>

          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85]">
            COLOR<br />
            <span className="rgb-text">YOUR SOUND</span>
          </h1>

          <p className="text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed font-light">
            The first <span className="text-white font-medium">visual marketplace</span> for beats. <br />
            Upload a reference, match the vibe, secure the bag.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Link
              href="/dashboard"
              className="group relative px-10 py-5 bg-white text-black rounded-full font-bold text-lg overflow-hidden hover:scale-105 transition-transform"
            >
              <span className="relative z-10 flex items-center gap-2">
                START DIGGING <ArrowRight className="w-5 h-5" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-red via-neon-green to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Feature Grid */}
      <section className="px-6 pb-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="col-span-1 md:col-span-2 glass-card rounded-3xl p-10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/20 rounded-full blur-[80px] -z-10 group-hover:bg-neon-blue/30 transition-colors" />
            <div className="relative z-10">
              <Disc className="w-12 h-12 text-neon-blue mb-6 animate-spin-slow" />
              <h3 className="text-4xl font-bold mb-4">Sonic Fingerprinting</h3>
              <p className="text-neutral-400 text-lg max-w-md">
                Our AI breaks down audio into pure data. BPM, Key, Timbre, and Energy. We don't trust tags, we trust the waveform.
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="glass-card rounded-3xl p-10 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-red/20 rounded-full blur-[60px] -z-10 group-hover:bg-neon-red/30 transition-colors" />
            <ShieldCheck className="w-12 h-12 text-neon-red mb-6" />
            <div>
              <h3 className="text-2xl font-bold mb-2">Secure Escrow</h3>
              <p className="text-neutral-400">
                Funds held safely. Files delivered instantly. Zero fraud.
              </p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="glass-card rounded-3xl p-10 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="absolute top-0 left-0 w-48 h-48 bg-neon-green/20 rounded-full blur-[60px] -z-10 group-hover:bg-neon-green/30 transition-colors" />
            <Zap className="w-12 h-12 text-neon-green mb-6" />
            <div>
              <h3 className="text-2xl font-bold mb-2">Vibe Match</h3>
              <p className="text-neutral-400">
                Drop a track. Get matches. It's magic.
              </p>
            </div>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="col-span-1 md:col-span-2 glass-card rounded-3xl p-10 relative overflow-hidden group flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-red/10 via-neon-green/10 to-neon-blue/10 opacity-50" />
            <div className="text-center relative z-10">
              <h3 className="text-3xl font-bold mb-2">Ready to create?</h3>
              <p className="text-neutral-400 mb-6">Join 10,000+ producers shaping the future of sound.</p>
              <Link href="/signup" className="inline-block px-8 py-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all font-bold">
                GET STARTED
              </Link>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-white" />
            <span className="font-bold tracking-tight">CRATE</span>
          </div>
          <p className="text-neutral-500 text-sm font-mono">
            © 2025 CRATE SYSTEMS INC.
          </p>
        </div>
      </footer>
    </div>
  );
}
