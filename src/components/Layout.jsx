import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    const location = useLocation();
    const isProjectsPage = location.pathname === '/projects';

    return (
        <div className={`min-h-screen ${isProjectsPage ? 'bg-background-dark-alt' : 'bg-background-dark'} text-white selection:bg-primary selection:text-background-dark`}>
            <Navbar />
            <main className={isProjectsPage ? "pt-32 pb-24 px-8 max-w-7xl mx-auto" : "pt-32 pb-12 px-6 max-w-7xl mx-auto"}>
                {children}
            </main>
            <Footer variant={isProjectsPage ? 'simple' : 'default'} />
            {/* Floating status indicator mainly for home page, or both */}
            {!isProjectsPage && (
                <div className="fixed bottom-6 right-6 bg-card-dark/60 backdrop-blur-xl px-5 py-3 rounded-full border border-white/10 flex items-center gap-3 shadow-2xl z-50">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Punjab, IN</span>
                </div>
            )}
            {isProjectsPage && (
                <div className="fixed bottom-6 right-6 z-50">
                    <Link to="/contact" className="bg-background-dark/80 backdrop-blur-xl px-6 py-3 rounded-full border border-primary/20 flex items-center gap-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:bg-primary/10 transition-colors">
                        <div className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                        </div>
                        <span className="text-xs font-bold text-primary uppercase tracking-widest">Available for Hire</span>
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Layout;
