import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 ${scrolled ? 'bg-[#c19a6b] shadow-md py-4' : 'bg-transparent py-4'}`}>
                <div className="relative w-full max-w-7xl mx-auto flex items-center justify-between px-6">

                    <div className="flex items-center gap-24">
                        {/* Left: Menu Trigger with custom hover effect */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen(true)}
                            className="group relative overflow-hidden"
                        >
                            <span className={`relative z-10 transition-colors ${scrolled ? 'text-white' : 'text-foreground'} group-hover:text-primary`}>
                                <Menu className="h-6 w-6" />
                            </span>
                            <span className="absolute inset-0 bg-primary/10 transform scale-0 group-hover:scale-100 transition-transform rounded-full" />
                        </Button>

                        {/* Logo - Moved Left next to menu & Smaller */}
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <img
                                src={scrolled ? "/logo cafe.png" : "/logo.png"}
                                alt="Esthetic Life"
                                className="h-10 md:h-12 w-auto object-contain"
                            />
                        </motion.div>
                    </div>

                    {/* Right: CTA (Desktop) */}
                    <div className="hidden md:block">
                        <Button size="sm" className="rounded-full px-6 bg-primary hover:bg-primary/90 text-white">
                            Agendar
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Modern Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
                            onClick={() => setIsOpen(false)}
                        />

                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed inset-y-0 left-0 z-[70] bg-background/95 backdrop-blur-xl w-full max-w-xs h-full border-r border-border/20 shadow-2xl p-8 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex justify-between items-center mb-12">
                                    <img src="/logo.png" alt="Esthetic Life" className="h-10 w-auto" />
                                    <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="hover:bg-primary/10 hover:text-primary rounded-full">
                                        <X className="h-6 w-6" />
                                    </Button>
                                </div>

                                <div className="flex flex-col gap-2">
                                    {[
                                        { name: 'Inicio', href: '/' },
                                        { name: 'Rinomodelacion', href: '/rinomodelacion' }
                                    ].map((item, index) => (
                                        <motion.div
                                            key={item.name}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <Link
                                                to={item.href}
                                                className="text-2xl font-medium py-3 border-b border-border/10 flex items-center justify-between group"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                <span className="group-hover:text-primary transition-colors">{item.name}</span>
                                                <ArrowRight className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <p className="text-muted-foreground text-sm">
                                    Rediseñando tu confianza con los mejores especialistas.
                                </p>
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="font-bold text-lg">E</span>
                                    </div>
                                    {/* More social icons could go here */}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};
