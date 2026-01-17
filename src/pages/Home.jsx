import React, { useRef } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Brands } from '@/components/Brands';
import { Services } from '@/components/Services';
import { Reviews } from '@/components/Reviews';
import { Location } from '@/components/Location';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

const Home = () => {
    return (
        <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-primary/20">
            <Navbar />
            <Hero />
            <Brands />
            <Services />
            <Reviews />
            <Location />
            <Contact />
            <Footer />
        </div>
    );
};

export default Home;
