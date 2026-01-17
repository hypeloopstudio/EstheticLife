import React from 'react';
import { Facebook, Instagram, MessageCircle, ArrowUp } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-zinc-950 text-white pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
            {/* Decorative Background Element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full opacity-30 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <img src="/logo footer.png" alt="Esthetic Life" className="h-12 w-auto opacity-90" />
                        <p className="text-zinc-400 leading-relaxed max-w-sm">
                            Especialistas en transformar tu imagen y potenciar tu confianza. Tecnología de vanguardia y atención personalizada para resultados naturales.
                        </p>
                        <div className="flex gap-4 pt-2">
                            {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-black transition-all duration-300">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Column */}
                    <div className="space-y-6 md:pl-20">
                        <h4 className="text-lg font-bold text-primary">Contacto</h4>
                        <ul className="space-y-4 text-zinc-400">
                            <li className="flex flex-col">
                                <span className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Dirección</span>
                                <span className="text-white">Av. Vitacura 2969, Las Condes, Santiago.</span>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Email</span>
                                <span className="text-white hover:text-primary transition-colors cursor-pointer">contacto@estheticlife.cl</span>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Teléfono</span>
                                <span className="text-white hover:text-primary transition-colors cursor-pointer">+56 9 1234 5678</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
                    <p>© {new Date().getFullYear()} Esthetic Life. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacidad</a>
                        <a href="#" className="hover:text-white transition-colors">Términos</a>
                        <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                            Subir <ArrowUp size={12} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
