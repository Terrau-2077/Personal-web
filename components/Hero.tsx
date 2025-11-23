import React from 'react';
import { SectionId } from '../types';
import { PORTFOLIO_OWNER, OWNER_ROLE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id={SectionId.HOME} className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 space-y-6 animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold tracking-wide mb-2">
            Available for hire
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
            Hi, I'm <span className="text-indigo-600">{PORTFOLIO_OWNER}</span>.
            <br />
            I build things for the web.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-lg leading-relaxed">
            I'm a {OWNER_ROLE} specializing in building (and occasionally designing) exceptional digital experiences.
          </p>
          <div className="flex gap-4 pt-4">
            <a
              href={`#${SectionId.PROJECTS}`}
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              View Work
            </a>
            <a
              href={`#${SectionId.CONTACT}`}
              className="px-8 py-3 bg-white text-slate-700 border border-slate-200 rounded-lg font-medium hover:border-indigo-600 hover:text-indigo-600 transition-all"
            >
              Contact Me
            </a>
          </div>
        </div>
        
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-200 to-purple-200 rounded-full blur-3xl opacity-30 transform translate-x-10 translate-y-10"></div>
            <img 
                src="https://picsum.photos/500/500?grayscale" 
                alt="Profile" 
                className="relative z-10 w-80 h-80 md:w-[28rem] md:h-[28rem] object-cover rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
            />
        </div>
      </div>
    </section>
  );
};

export default Hero;