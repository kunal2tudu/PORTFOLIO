import React from 'react';

const Footer = ({ variant = 'default' }) => {
    if (variant === 'simple') {
        return (
            <footer className="bg-card-dark/30 border-t border-white/5 py-12">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="text-primary">
                            <span className="material-symbols-outlined text-2xl">terminal</span>
                        </div>
                        <span className="text-lg font-bold tracking-tight">Kunal Tudu</span>
                    </div>
                    <div className="flex gap-10">
                        <a className="text-xs font-bold text-slate-500 hover:text-primary transition-colors tracking-widest" href="https://www.linkedin.com/in/kunal-tudu-2144432a1/" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
                        <a className="text-xs font-bold text-slate-500 hover:text-primary transition-colors tracking-widest" href="https://github.com/kunal2tudu" target="_blank" rel="noopener noreferrer">GITHUB</a>
                        <a className="text-xs font-bold text-slate-500 hover:text-primary transition-colors tracking-widest" href="https://letterboxd.com/DESIkun/" target="_blank" rel="noopener noreferrer">LETTERBOXD</a>
                    </div>
                    <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.4em]">© 2024 DIGITAL ARTIFACT</p>
                </div>
            </footer>
        );
    }

    return (
        <footer className="mt-24 px-6 pb-24 max-w-7xl mx-auto">
            <div className="border-t border-white/10 pt-16 flex flex-col items-center text-center gap-10">
                <div className="flex items-center gap-3">
                    <div className="text-primary bg-primary/10 p-2 rounded-lg">
                        <span className="material-symbols-outlined text-2xl">terminal</span>
                    </div>
                    <span className="text-2xl font-bold tracking-tight">Kunal Tudu</span>
                </div>
                <div className="flex gap-12 text-slate-400 font-bold uppercase text-xs tracking-widest">
                    <a className="hover:text-primary transition-colors" href="https://www.linkedin.com/in/kunal-tudu-2144432a1/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a className="hover:text-primary transition-colors" href="https://github.com/kunal2tudu" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a className="hover:text-primary transition-colors" href="https://letterboxd.com/DESIkun/" target="_blank" rel="noopener noreferrer">Letterboxd</a>
                </div>
                <p className="text-[10px] text-slate-600 uppercase tracking-[0.5em] font-medium">
                    © 2024 Digital Experience by Kunal Tudu
                </p>
            </div>
        </footer>
    );
};

export default Footer;
