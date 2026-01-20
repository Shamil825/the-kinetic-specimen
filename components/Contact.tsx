
import React from 'react';
import { Send, FileText, Share2 } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="connect" className="py-32 border-t border-specimen-ink">
        <div className="px-12 md:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                <div>
                    <div className="flex items-center gap-4 mb-12">
                        <FileText size={20} className="text-specimen-blueprint" />
                        <span className="font-mono text-[10px] font-bold text-specimen-blueprint uppercase tracking-[0.5em]">COMMUNICATION_LINK</span>
                    </div>
                    <h2 className="font-display font-black text-6xl md:text-[8rem] leading-[0.8] uppercase tracking-tighter mb-12">
                        Get in<br/>touch.
                    </h2>
                    <p className="font-sans text-xl text-specimen-ink/60 max-w-sm mb-16 leading-relaxed">
                        Currently accepting high-impact engineering projects and architectural design studies.
                    </p>
                    
                    <div className="space-y-4">
                        <a href="mailto:hello@aaron.specimen" className="flex items-center gap-6 group">
                            <div className="w-12 h-12 rounded-full border border-specimen-ink flex items-center justify-center group-hover:bg-specimen-blueprint group-hover:border-specimen-blueprint group-hover:text-white transition-all">
                                <Share2 size={18} />
                            </div>
                            <span className="font-mono text-xl font-bold uppercase tracking-widest">hello@aaron.specimen</span>
                        </a>
                    </div>
                </div>

                <div className="bg-specimen-gray/20 p-12 border border-specimen-gray">
                    <form className="space-y-12">
                        <div className="flex flex-col gap-2">
                            <label className="font-mono text-[9px] font-bold text-specimen-blueprint uppercase tracking-widest">01 / IDENTITY</label>
                            <input type="text" className="w-full bg-transparent border-b border-specimen-ink py-4 font-display text-2xl uppercase focus:outline-none focus:border-specimen-blueprint transition-colors placeholder:opacity-10" placeholder="NAME_OR_COMPANY" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="font-mono text-[9px] font-bold text-specimen-blueprint uppercase tracking-widest">02 / PROTOCOL</label>
                            <input type="email" className="w-full bg-transparent border-b border-specimen-ink py-4 font-display text-2xl uppercase focus:outline-none focus:border-specimen-blueprint transition-colors placeholder:opacity-10" placeholder="EMAIL_ADDRESS" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="font-mono text-[9px] font-bold text-specimen-blueprint uppercase tracking-widest">03 / MANIFESTO</label>
                            <textarea rows={2} className="w-full bg-transparent border-b border-specimen-ink py-4 font-display text-2xl uppercase focus:outline-none focus:border-specimen-blueprint transition-colors resize-none placeholder:opacity-10" placeholder="PROJECT_DETAILS"></textarea>
                        </div>
                        
                        <button className="w-full h-24 bg-specimen-ink text-white font-mono font-bold text-xl uppercase tracking-widest flex items-center justify-center gap-8 hover:bg-specimen-blueprint transition-all group shadow-lg">
                            <span>TRANSMIT_DATA</span>
                            <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  );
};
