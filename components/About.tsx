import React from 'react';
import { SKILLS } from '../constants';
import { SectionId } from '../types';

const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">About Me</h2>
          <div className="h-1 w-20 bg-indigo-600 mx-auto rounded"></div>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            I have a passion for creating intuitive, dynamic user experiences. With a background in design and computer science, I bridge the gap between aesthetics and functionality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start" id={SectionId.SKILLS}>
           {/* Biography Text */}
           <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
             <h3 className="text-xl font-bold text-slate-800 mb-4">Who am I?</h3>
             <p className="text-slate-600 mb-4 leading-relaxed">
               I am a developer based in San Francisco with over 5 years of experience in the tech industry. I love turning complex problems into simple, beautiful, and intuitive designs.
             </p>
             <p className="text-slate-600 leading-relaxed">
               When I'm not pushing pixels, you'll find me exploring the outdoors, reading sci-fi novels, or experimenting with new cooking recipes.
             </p>
           </div>

           {/* Skills Grid */}
           <div className="space-y-8">
             {SKILLS.map((skillGroup) => (
               <div key={skillGroup.category}>
                 <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                   {skillGroup.category}
                 </h4>
                 <div className="flex flex-wrap gap-2">
                   {skillGroup.items.map((skill) => (
                     <span 
                       key={skill}
                       className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-medium shadow-sm hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                     >
                       {skill}
                     </span>
                   ))}
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;