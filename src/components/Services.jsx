import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services = () => {
    return (
        <section id="services" className="py-24 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex justify-between items-start mb-12 px-2">
                    <div className="flex flex-col">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Tratamientos</h2>
                        <span className="text-3xl md:text-4xl font-serif italic text-primary mt-1">Destacados</span>
                    </div>
                    <div className="text-primary/60">
                        <Sparkles className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {/* Card 1: Rinomodelación */}
                    <Link to="/rinomodelacion">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="relative h-[450px] w-full rounded-[2.5rem] overflow-hidden group cursor-pointer shadow-xl"
                        >
                            {/* Background Image Placeholder */}
                            <div className="absolute inset-0 bg-zinc-800">
                                {/* You would replace this with your actual image */}
                                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700"></div>
                            </div>

                            {/* Gradient Overlay for Text Readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-8 flex items-end justify-between">
                                <div className="space-y-2 max-w-[70%]">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">Rinomodelación</h3>
                                    <p className="text-white/70 text-sm md:text-base font-light">
                                        Perfilado nasal sin cirugía con Ácido Hialurónico.
                                    </p>
                                </div>

                                {/* Link Button */}
                                <div className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium group-hover:bg-white group-hover:text-black transition-all duration-300 shadow-lg">
                                    Ver
                                </div>
                            </div>
                        </motion.div>
                    </Link>

                    {/* Example Placeholder Card (Optional, hidden on mobile if needed or just showing empty state to match design) */}
                    {/* For now, keeping only one as requested, but structure allows adding more easily */}
                </div>
            </div>
        </section>
    )
}
