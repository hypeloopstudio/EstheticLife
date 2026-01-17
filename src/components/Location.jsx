import React from 'react';
import { MapPin, Clock } from 'lucide-react';

export const Location = () => {
    return (
        <section className="py-24 px-6 bg-secondary/20">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-start mb-12 px-2">
                    <div className="flex flex-col">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Nuestra</h2>
                        <span className="text-3xl md:text-4xl font-serif italic text-primary mt-1">Ubicación</span>
                    </div>
                    <div className="text-primary/60">
                        <MapPin className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">Dirección</h3>
                                    <p className="text-muted-foreground leading-relaxed">Av. Vitacura 2969, Las Condes<br />Región Metropolitana, Chile</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">Horarios</h3>
                                    <p className="text-muted-foreground leading-relaxed">Lunes a Viernes: 9:00 - 19:00<br />Sábados: 10:00 - 14:00</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-muted rounded-3xl h-[400px] w-full relative overflow-hidden shadow-lg border border-border">
                        <iframe
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            marginHeight="0"
                            marginWidth="0"
                            src="https://maps.google.com/maps?q=Av.+Vitacura+2969,+Las+Condes,+Regi%C3%B3n+Metropolitana,+Chile&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            className="filter grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                            title="Ubicación Esthetic Life"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    )
}
