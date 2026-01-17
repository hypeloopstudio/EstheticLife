import React, { useEffect, useRef } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { BeforeAfter } from '@/components/BeforeAfter';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

const Rinomodelacion = () => {
    const formRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-primary/20">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-32 md:pb-48 px-6 overflow-hidden bg-secondary/20">
                <div className="max-w-4xl mx-auto text-center z-10 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Rinomodelación <span className="text-primary font-serif italic block mt-2">Sin Cirugía</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
                            Transforma tu perfil en menos de 30 minutos. Resultados inmediatos, sin pabellón y con recuperación instantánea. La armonización que siempre soñaste.
                        </p>
                        <Button size="lg" onClick={scrollToForm} className="rounded-full px-8 py-6 text-lg font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                            Evaluar mi caso
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* Before / After - Overlapping */}
            <section className="relative z-20 -mt-24 md:-mt-36 px-6 pb-12 pointer-events-none">
                <div className="pointer-events-auto">
                    <BeforeAfter />
                </div>
            </section>

            {/* Information Grid */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                                <Sparkles size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">¿En qué consiste?</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Es un procedimiento médico estético que permite corregir imperfecciones de la nariz mediante la aplicación precisa de Ácido Hialurónico de alta densidad. Logramos levantar la punta, rectificar el dorso y mejorar la simetría.
                                </p>
                            </div>
                        </div>
                        <div className="space-y-4 pt-4">
                            {['Duración: 12 a 18 meses', 'Procedimiento: 30 minutos', 'Anestesia: Local (tópica)', 'Recuperación: Inmediata'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                                    <span className="font-medium text-foreground/80">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px]">
                        <img
                            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
                            alt="Especialista Rinomodelacion"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section ref={formRef} className="py-24 px-6 bg-background">
                <div className="max-w-xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Agenda tu Evaluación</h2>
                        <p className="text-muted-foreground">Déjanos tus datos para analizar tu caso.</p>
                    </div>

                    <form className="space-y-8 bg-card p-8 md:p-12 rounded-[2rem] shadow-xl border border-border/50">
                        {[1, 2, 3, 4].map((num) => (
                            <div key={num} className="space-y-3">
                                <label className="text-base font-semibold block">Pregunta {num} de Evaluación</label>
                                <input
                                    type="text"
                                    className="w-full bg-muted/50 border border-input rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                    placeholder={`Respuesta a la pregunta ${num}...`}
                                />
                            </div>
                        ))}

                        <Button size="lg" className="w-full text-lg py-6 rounded-xl mt-4">
                            Enviar Solicitud
                        </Button>
                    </form>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Rinomodelacion;
