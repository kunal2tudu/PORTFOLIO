import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    const isProjectsPage = location.pathname === '/projects';

    if (isProjectsPage) {
        return (
            <nav className="fixed top-0 left-0 right-0 z-50 glass-header border-b border-white/5">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
                    <div className="flex items-center gap-3">
                        <div className="text-primary">
                            <span className="material-symbols-outlined text-3xl">terminal</span>
                        </div>
                        <Link to="/" className="text-2xl font-bold tracking-tight">KT<span className="text-primary">.</span></Link>
                    </div>
                    <div className="hidden md:flex items-center gap-10">
                        <a className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest" href="#projects">Projects</a>
                        <a className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest" href="#education">Education</a>
                        <a className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest" href="#tech-stack">Tech Stack</a>
                        <button className="bg-primary/10 text-primary border border-primary/20 px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-primary hover:text-background-dark transition-all">Resume</button>
                    </div>
                    <div className="md:hidden">
                        <button className="p-2 text-primary">
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>
            </nav>
        );
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-header border-b border-white/5">
            <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
                <div className="flex items-center gap-3">
                    <div className="text-primary flex items-center justify-center bg-primary/10 p-2 rounded-lg">
                        <span className="material-symbols-outlined text-2xl">terminal</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">Kunal Tudu</span>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/contact" className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-bold border border-primary/20 hover:bg-primary hover:text-background-dark transition-all">
                        <span className="material-symbols-outlined text-sm">mail</span>
                        Contact
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
