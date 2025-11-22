import { Play, Heart, MoreHorizontal, TrendingUp } from "lucide-react";

const TRENDING_BEATS = [
    { id: 1, title: "Nightcall", producer: "Kavinsky_Type", bpm: 128, key: "Am", price: 29.99, image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&auto=format&fit=crop" },
    { id: 2, title: "Cyberpunk City", producer: "NeonGlitch", bpm: 140, key: "F#m", price: 34.99, image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=300&auto=format&fit=crop" },
    { id: 3, title: "Deep Space", producer: "VoidWalker", bpm: 120, key: "Cm", price: 24.99, image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=300&auto=format&fit=crop" },
    { id: 4, title: "Industrial Decay", producer: "RustBelt", bpm: 95, key: "Dm", price: 19.99, image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=300&auto=format&fit=crop" },
];

export default function DashboardPage() {
    return (
        <div className="p-8 space-y-12">
            {/* Welcome Header */}
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-5xl font-black tracking-tighter mb-2">
                        GOOD EVENING, <span className="rgb-text">PRODUCER</span>.
                    </h1>
                    <p className="text-neutral-400 font-mono">SYSTEM STATUS: OPTIMAL // READY TO DIG</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-6 py-2 bg-white text-black rounded-full font-bold text-sm hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                        UPLOAD BEAT
                    </button>
                </div>
            </div>

            {/* Featured Section */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-neon-red" />
                        TRENDING NOW
                    </h2>
                    <button className="text-sm text-neutral-500 hover:text-white font-mono">VIEW_ALL</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {TRENDING_BEATS.map((beat) => (
                        <div key={beat.id} className="group glass-card rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300">
                            <div className="aspect-square relative">
                                <img src={beat.image} alt={beat.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                                    <button className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.5)]">
                                        <Play className="w-6 h-6 fill-current ml-1" />
                                    </button>
                                </div>
                                <div className="absolute top-3 right-3">
                                    <button className="p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-neon-red hover:text-white transition-colors">
                                        <Heart className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-white truncate text-lg">{beat.title}</h3>
                                        <p className="text-sm text-neutral-500 truncate font-mono">{beat.producer}</p>
                                    </div>
                                    <span className="text-sm font-bold text-neon-green">${beat.price}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 mt-3">
                                    <span className="bg-white/5 px-2 py-1 rounded border border-white/5">{beat.bpm} BPM</span>
                                    <span className="bg-white/5 px-2 py-1 rounded border border-white/5">{beat.key}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Recent Activity */}
            <section>
                <h2 className="text-xl font-bold mb-6">RECENT UPLOADS</h2>
                <div className="glass-card rounded-2xl overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-white/5 text-neutral-400 font-mono text-xs">
                            <tr>
                                <th className="px-6 py-4">TITLE</th>
                                <th className="px-6 py-4">BPM</th>
                                <th className="px-6 py-4">KEY</th>
                                <th className="px-6 py-4">DATE</th>
                                <th className="px-6 py-4 text-right">ACTION</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="group hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <div className="w-10 h-10 bg-neutral-900 rounded-lg relative overflow-hidden border border-white/5 group-hover:border-neon-blue/50 transition-colors">
                                            <img src={`https://source.unsplash.com/random/100x100?sig=${i}`} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                                <Play className="w-4 h-4 fill-white text-white" />
                                            </div>
                                        </div>
                                        <span className="font-bold text-white">Untitled Beat {i}</span>
                                    </td>
                                    <td className="px-6 py-4 text-neutral-400 font-mono">14{i}</td>
                                    <td className="px-6 py-4 text-neutral-400 font-mono">Cm</td>
                                    <td className="px-6 py-4 text-neutral-500 font-mono">2h ago</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-neutral-500 hover:text-white">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
