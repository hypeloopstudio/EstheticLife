import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export const BeforeAfter = () => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef(null);

    const handleDrag = (e, info) => {
        if (containerRef.current) {
            const { width } = containerRef.current.getBoundingClientRect();
            // Convert drag x position to percentage
            // We need to account that drag is relative to start, so better simple mouse/touch events or assume simple slider for now 
            // Let's use a simpler input range approach for robustness or a pure div calculation
        }
    };

    const handleMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderPosition(percent);
    }

    const handleTouchMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const touch = e.touches[0];
        const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        setSliderPosition(percent);
    }

    return (
        <div className="w-full max-w-3xl mx-auto select-none">
            <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Resultados Inmediatos</h3>
                <p className="text-muted-foreground">Desliza para ver el cambio</p>
            </div>

            <div
                ref={containerRef}
                className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden cursor-ew-resize shadow-2xl border-4 border-white/20"
                onMouseMove={handleMove}
                onTouchMove={handleTouchMove}
            >
                {/* Image 2 (After) - Background */}
                {/* Image 2 (After) - Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=2000&auto=format&fit=crop')" }}
                />
                <span className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium z-10 backdrop-blur-sm">Después</span>

                {/* Image 1 (Before) - Clipped Overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center border-r-2 border-white/50"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=2000&auto=format&fit=crop')",
                        clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                    }}
                />
                <span className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium z-20 backdrop-blur-sm">Antes</span>

                {/* Slider Handle */}
                <div
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-30 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                    style={{ left: `${sliderPosition}%` }}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black"><path d="m9 18 6-6-6-6" /></svg>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute text-black rotate-180"><path d="m9 18 6-6-6-6" /></svg>
                    </div>
                </div>
            </div>
        </div>
    )
}
