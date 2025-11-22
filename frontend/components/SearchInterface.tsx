'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Music, Loader2, Play, Pause, Search } from 'lucide-react';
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

export default function SearchInterface() {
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

        // Simulate API call to Python Backend + Supabase Vector Search
        // In real app: 
        // 1. FormData append file -> POST /api/analyze
        // 2. Get vector -> POST /api/search-beats { vector }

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
        <div className="w-full max-w-4xl mx-auto p-6">
            {/* Header */}
            <div className="mb-12 text-center space-y-4">
                <h1 className="text-5xl font-bold tracking-tighter text-white">
                    CRATE<span className="text-neutral-500">.</span>
                </h1>
                <p className="text-neutral-400 text-lg tracking-wide">
                    SONIC SIMILARITY ENGINE
                </p>
            </div>

            {/* Drop Zone */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                    "relative group cursor-pointer transition-all duration-500 ease-out",
                    "border border-dashed rounded-xl h-64 flex flex-col items-center justify-center",
                    "bg-neutral-900/50 backdrop-blur-sm",
                    isDragging
                        ? "border-white/50 bg-neutral-800/80 scale-[1.02] shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                        : "border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/80"
                )}
            >
                <input
                    type="file"
                    accept="audio/*"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                />

                <AnimatePresence mode="wait">
                    {analyzing ? (
                        <motion.div
                            key="analyzing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center space-y-4"
                        >
                            <Loader2 className="w-12 h-12 text-white animate-spin" />
                            <p className="text-neutral-400 font-mono text-sm animate-pulse">
                                EXTRACTING SONIC FINGERPRINT...
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center space-y-4 text-center"
                        >
                            <div className={cn(
                                "p-4 rounded-full transition-colors duration-300",
                                isDragging ? "bg-white/10 text-white" : "bg-neutral-800 text-neutral-500 group-hover:text-neutral-300"
                            )}>
                                <Upload className="w-8 h-8" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-neutral-200 font-medium">
                                    {fileName ? `Analyzed: ${fileName}` : "Drop a reference track"}
                                </p>
                                <p className="text-neutral-500 text-sm">
                                    MP3, WAV, AIFF supported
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
                        className="mt-16 space-y-6"
                    >
                        <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                            <h2 className="text-xl font-light text-white flex items-center gap-2">
                                <Search className="w-5 h-5 text-neutral-500" />
                                MATCHED BEATS
                            </h2>
                            <span className="text-neutral-500 text-sm font-mono">
                                BASED ON SPECTRAL ANALYSIS
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {results.map((beat, i) => (
                                <motion.div
                                    key={beat.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group relative bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden hover:border-neutral-600 transition-colors"
                                >
                                    {/* Image */}
                                    <div className="aspect-square bg-neutral-800 relative overflow-hidden">
                                        <img
                                            src={beat.imageUrl}
                                            alt={beat.title}
                                            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                            <button className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
                                                <Play className="w-6 h-6 fill-current" />
                                            </button>
                                        </div>

                                        {/* Match Score Badge */}
                                        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-white/10 px-2 py-1 rounded text-xs font-mono text-green-400">
                                            {Math.round(beat.similarity * 100)}% MATCH
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="p-4 space-y-3">
                                        <div>
                                            <h3 className="text-white font-medium truncate">{beat.title}</h3>
                                            <p className="text-neutral-500 text-sm truncate">by {beat.producer}</p>
                                        </div>

                                        <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
                                            <span className="bg-neutral-800 px-1.5 py-0.5 rounded">{beat.bpm} BPM</span>
                                            <span className="bg-neutral-800 px-1.5 py-0.5 rounded">{beat.key}</span>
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
