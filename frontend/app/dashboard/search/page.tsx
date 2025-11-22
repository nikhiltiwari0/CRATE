'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Loader2, Search, Play, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock type for a Beat
interface Beat {
    id: string;
    title: string;
    producer: string;
    bpm: number;
    key: string;
    similarity: number; // 0-1
    imageUrl: string;
}

export default function SearchPage() {
    const [isDragging, setIsDragging] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [results, setResults] = useState<Beat[]>([]);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0 && files[0].type.startsWith('audio/')) {
            handleFileUpload(files[0]);
        }
    }, []);

    const handleFileUpload = async (file: File) => {
        setFileName(file.name);
        setAnalyzing(true);
        setResults([]); // Clear previous

        setTimeout(() => {
            setAnalyzing(false);
            // Mock Results
            setResults([
                {
                    id: '1',
                    title: 'Midnight Drive',
                    producer: 'MetroBoomin_Clone',
                    bpm: 140,
                    key: 'C# Minor',
                    similarity: 0.98,
                    imageUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&auto=format&fit=crop',
                },
                {
                    id: '2',
                    title: 'Neon Rain',
                    producer: 'SynthWaveKing',
                    bpm: 138,
                    key: 'C# Minor',
                    similarity: 0.92,
                    imageUrl: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=300&auto=format&fit=crop',
                },
                {
                    id: '3',
                    title: 'Industrial Complex',
                    producer: 'NineInchNailsType',
                    bpm: 142,
                    key: 'D Minor',
                    similarity: 0.89,
                    imageUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=300&auto=format&fit=crop',
                },
            ]);
        }, 2500);
    };

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-4xl font-black tracking-tighter mb-2 flex items-center gap-3">
                    <Zap className="w-8 h-8 text-neon-green" />
                    SONIC SEARCH
                </h1>
                <p className="text-neutral-400 font-mono">DROP_REFERENCE // MATCH_VIBE</p>
            </div>

            {/* Drop Zone */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                    "relative group cursor-pointer transition-all duration-500 ease-out",
                    "border border-dashed rounded-3xl h-80 flex flex-col items-center justify-center overflow-hidden",
                    "bg-black/50 backdrop-blur-sm",
                    isDragging
                        ? "border-neon-blue bg-neon-blue/10 scale-[1.01] shadow-[0_0_50px_rgba(0,85,255,0.2)]"
                        : "border-white/10 hover:border-white/30 hover:bg-white/5"
                )}
            >
                <input
                    type="file"
                    accept="audio/*"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                />

                {/* Animated Background Grid */}
                <div className="absolute inset-0 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

                <AnimatePresence mode="wait">
                    {analyzing ? (
                        <motion.div
                            key="analyzing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center space-y-6 relative z-10"
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-neon-red via-neon-green to-neon-blue blur-xl opacity-50 animate-pulse" />
                                <Loader2 className="w-16 h-16 text-white animate-spin relative z-10" />
                            </div>
                            <p className="text-white font-mono text-sm animate-pulse tracking-widest">
                                ANALYZING SPECTRAL SIGNATURE...
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center space-y-6 text-center relative z-10"
                        >
                            <div className={cn(
                                "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500",
                                isDragging ? "bg-neon-blue text-black scale-110" : "bg-white/5 text-neutral-400 group-hover:text-white group-hover:bg-white/10 border border-white/10"
                            )}>
                                <Upload className="w-8 h-8" />
                            </div>
                            <div className="space-y-2">
                                <p className="text-white font-bold text-2xl">
                                    {fileName ? `Analyzed: ${fileName}` : "Drop a reference track"}
                                </p>
                                <p className="text-neutral-500 text-sm font-mono">
                                    MP3, WAV, AIFF SUPPORTED
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Results Grid */}
            <AnimatePresence>
                {results.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-16 space-y-8"
                    >
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                                <Search className="w-6 h-6 text-neon-blue" />
                                MATCHED BEATS
                            </h2>
                            <span className="text-neon-blue text-sm font-mono border border-neon-blue/30 px-3 py-1 rounded-full bg-neon-blue/10">
                                {results.length} RESULTS FOUND
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {results.map((beat, i) => (
                                <motion.div
                                    key={beat.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group relative glass-card rounded-2xl overflow-hidden hover:-translate-y-2"
                                >
                                    {/* Image */}
                                    <div className="aspect-square bg-neutral-900 relative overflow-hidden">
                                        <img
                                            src={beat.imageUrl}
                                            alt={beat.title}
                                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                            <button className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                                                <Play className="w-6 h-6 fill-current ml-1" />
                                            </button>
                                        </div>

                                        {/* Match Score Badge */}
                                        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-neon-green/50 px-3 py-1.5 rounded-lg text-sm font-bold font-mono text-neon-green shadow-[0_0_15px_rgba(0,255,85,0.2)]">
                                            {Math.round(beat.similarity * 100)}% MATCH
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="p-5 space-y-3">
                                        <div>
                                            <h3 className="text-white font-bold truncate text-lg">{beat.title}</h3>
                                            <p className="text-neutral-500 text-sm truncate font-mono">by {beat.producer}</p>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                                            <span className="bg-white/5 px-2 py-1 rounded border border-white/5">{beat.bpm} BPM</span>
                                            <span className="bg-white/5 px-2 py-1 rounded border border-white/5">{beat.key}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
