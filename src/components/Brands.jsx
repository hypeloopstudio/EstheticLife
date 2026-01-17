import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const brands = [
    "FDA Approved",
    "CE Certified",
    "Premium Quality",
    "Excellence Award",
    "Dermatologically Tested",
    "Satisfaction Guarantee"
];

export const Brands = () => {
    return (
        <section className="py-12 border-y border-border/40 bg-background/50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-12">
                <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Marcas</h2>
                        <span className="text-2xl md:text-3xl font-serif italic text-primary mt-1">Certificaciones</span>
                    </div>
                    <div className="text-primary/60">
                        <Award className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                </div>
            </div>

            {/* Infinite Carousel using Framer Motion */}
            <div className="flex overflow-hidden relative w-full mask-gradient-to-r">
                <motion.div
                    className="flex gap-16 md:gap-24 whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 20
                    }}
                >
                    {/* Duplicating items for seamless loop */}
                    {[...brands, ...brands].map((brand, index) => (
                        <span key={index} className="text-xl md:text-3xl font-bold text-foreground/20 hover:text-primary/50 transition-colors cursor-default">
                            {brand}
                        </span>
                    ))}
                </motion.div>
            </div>

            <style jsx>{`
        .mask-gradient-to-r {
            mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
        </section>
    )
}
