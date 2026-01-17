import React from 'react';
import { Star } from 'lucide-react';

export const Reviews = () => {
    return (
        <section className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-start mb-12 px-2">
                    <div className="flex flex-col">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Experiencias</h2>
                        <span className="text-3xl md:text-4xl font-serif italic text-primary mt-1">Reales</span>
                    </div>
                    <div className="text-primary/60">
                        <Star className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:border-primary/30 transition-colors">
                            <div className="flex gap-1 text-primary mb-4">
                                {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                            </div>
                            <p className="text-muted-foreground mb-6 italic">"El cambio en mi confianza fue radical. El equipo es súper profesional y el lugar es hermoso. Totalmente recomendado."</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground">
                                    {String.fromCharCode(64 + i)}
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground">Cliente Verificado</p>
                                    <p className="text-xs text-muted-foreground">Reseña de Google</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
