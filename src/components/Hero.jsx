import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero = () => {
    const videoRef = useRef(null);

    const handleVideoClick = (e) => {
        // Prevent creating conflict with native controls if user clicks specifically on them
        // However, standard onClick usually works fine for the video surface area.
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
            } else {
                videoRef.current.pause();
            }
        }
    };

    return (
        <section className="relative pt-32 pb-16 px-6 md:pt-40 md:pb-24 overflow-hidden min-h-[80vh] flex flex-col items-center justify-center text-center">
            <div className="max-w-3xl mx-auto space-y-8 z-10">

                {/* Title */}
                <motion.h1
                    className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    Especialistas en rediseñar tu <span className="italic text-primary font-serif">confianza.</span>
                </motion.h1>

                {/* Subtext */}
                <motion.p
                    className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                >
                    Odontología de alta precisión y estética facial avanzada. De la implantología a la armonización, cuidamos cada detalle de tu salud y belleza.
                </motion.p>

                {/* CTA and TikTok Placeholder */}
                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                >
                    <a href="#services">
                        <Button size="lg" className="w-full sm:w-auto text-base font-semibold px-8 py-6 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all gap-2 group">
                            Ver Tratamientos
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </a>


                </motion.div>

                {/* TikTok Video Space - Below CTA */}
                <motion.div
                    className="flex justify-center w-full pt-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                >
                    <div className="relative w-[280px] aspect-[9/16] rounded-[2rem] border-8 border-black overflow-hidden shadow-2xl bg-black rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                        <video
                            ref={videoRef}
                            src="/tiktok-video.mp4"
                            className="w-full h-full object-cover cursor-pointer"
                            controls
                            controlsList="nodownload nofullscreen noremoteplayback"
                            disablePictureInPicture
                            playsInline
                            onClick={handleVideoClick}
                        />
                    </div>
                </motion.div>
            </div>

            {/* Background Gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[140%] h-[140%] bg-[radial-gradient(ellipse_at_center,rgba(193,154,107,0.15),transparent_60%)] pointer-events-none"></div>
        </section>
    );
};
