import React from 'react';
import { Mail, Phone, Info } from 'lucide-react';

export const Contact = () => {
    return (
        <section className="py-24 px-6 bg-background">
            <div className="max-w-3xl mx-auto">
                <div className="flex justify-between items-start mb-16 px-2">
                    <div className="flex flex-col">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Información</h2>
                        <span className="text-3xl md:text-4xl font-serif italic text-primary mt-1">De Contacto</span>
                    </div>
                    <div className="text-primary/60">
                        <Info className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Email Card */}
                    <div className="bg-card p-8 rounded-3xl border border-border/50 flex flex-col items-center text-center hover:border-primary/30 transition-all group">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                            <Mail className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Correo Electrónico</h3>
                        <p className="text-muted-foreground mb-6">Escríbenos para dudas o presupuestos.</p>
                        <a href="mailto:contacto@estheticlife.cl" className="text-lg font-medium hover:text-primary transition-colors">
                            contacto@estheticlife.cl
                        </a>
                    </div>

                    {/* Phone Card */}
                    <div className="bg-card p-8 rounded-3xl border border-border/50 flex flex-col items-center text-center hover:border-primary/30 transition-all group">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                            <Phone className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Teléfono / WhatsApp</h3>
                        <p className="text-muted-foreground mb-6">Agenda tu hora directamente.</p>
                        <a href="tel:+56912345678" className="text-lg font-medium hover:text-primary transition-colors">
                            +56 9 1234 5678
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
