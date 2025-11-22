import Link from "next/link";
import { Home, Search, Library, Settings, Disc, Play, SkipForward, SkipBack, Volume2 } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-black text-white flex selection:bg-neon-blue selection:text-white">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-black/50 backdrop-blur-xl flex flex-col fixed h-full z-40">
                <div className="p-6">
                    <Link href="/dashboard" className="flex items-center gap-2 group">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-neon-red via-neon-green to-neon-blue animate-spin-slow blur-[1px] group-hover:blur-0 transition-all" />
                        <span className="font-bold tracking-tight text-lg">CRATE</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/dashboard" className="group flex items-center gap-3 px-4 py-3 text-sm font-bold text-white bg-white/5 rounded-xl border border-white/5 hover:border-neon-red/50 transition-all">
                        <Home className="w-5 h-5 text-neon-red group-hover:text-white transition-colors" />
                        Home
                    </Link>
                    <Link href="/dashboard/search" className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl border border-transparent hover:border-neon-green/50 transition-all">
                        <Search className="w-5 h-5 group-hover:text-neon-green transition-colors" />
                        Search
                    </Link>
                    <Link href="/dashboard/library" className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl border border-transparent hover:border-neon-blue/50 transition-all">
                        <Library className="w-5 h-5 group-hover:text-neon-blue transition-colors" />
                        Collection
                    </Link>
                </nav>

                <div className="p-4 border-t border-white/5">
                    <Link href="/settings" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                        <Settings className="w-5 h-5" />
                        Settings
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 mb-24 overflow-y-auto min-h-screen bg-black">
                {children}
            </main>

            {/* Global Player */}
            <div className="fixed bottom-0 left-0 right-0 h-24 bg-black/80 backdrop-blur-xl border-t border-white/5 flex items-center px-6 z-50">
                {/* Track Info */}
                <div className="w-1/3 flex items-center gap-4">
                    <div className="w-14 h-14 bg-neutral-900 rounded-lg overflow-hidden relative group border border-white/10">
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Disc className="w-6 h-6 animate-spin-slow text-white" />
                        </div>
                        <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=100&auto=format&fit=crop" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-white">Midnight Drive</h4>
                        <p className="text-xs text-neutral-500 font-mono">METRO_CLONE</p>
                    </div>
                </div>

                {/* Controls */}
                <div className="w-1/3 flex flex-col items-center gap-2">
                    <div className="flex items-center gap-6">
                        <button className="text-neutral-400 hover:text-white transition-colors"><SkipBack className="w-5 h-5" /></button>
                        <button className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                        </button>
                        <button className="text-neutral-400 hover:text-white transition-colors"><SkipForward className="w-5 h-5" /></button>
                    </div>
                    {/* RGB Progress Bar */}
                    <div className="w-full max-w-md h-1 bg-neutral-900 rounded-full overflow-hidden">
                        <div className="w-1/3 h-full bg-gradient-to-r from-neon-red via-neon-green to-neon-blue rounded-full" />
                    </div>
                </div>

                {/* Volume/Extra */}
                <div className="w-1/3 flex items-center justify-end gap-4">
                    <Volume2 className="w-5 h-5 text-neutral-400" />
                    <div className="w-24 h-1 bg-neutral-900 rounded-full overflow-hidden">
                        <div className="w-2/3 h-full bg-white rounded-full" />
                    </div>
                </div>
            </div>
        </div>
    );
}
