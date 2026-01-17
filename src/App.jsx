import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import Rinomodelacion from '@/pages/Rinomodelacion';
import ScrollToTop from '@/components/ScrollToTop';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/rinomodelacion" element={<Rinomodelacion />} />
            </Routes>
        </Router>
    );
}

export default App;
