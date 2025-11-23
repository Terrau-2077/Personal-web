import React from 'react';
import { PROJECTS, Icons } from '../constants';
import { SectionId } from '../types';

const Projects: React.FC = () => {
  return (
    <section id={SectionId.PROJECTS} className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Projects</h2>
                <div className="h-1 w-20 bg-indigo-600 rounded"></div>
            </div>
            <a href="#" className="hidden md:flex items-center text-indigo-600 font-medium hover:text-indigo-800 mt-4 md:mt-0 group">
                View all projects 
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100"
            >
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <a href={project.link} className="p-3 bg-white rounded-full text-slate-900 hover:text-indigo-600 transition-colors">
                        <Icons.Github className="w-6 h-6" />
                    </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-slate-600 mb-4 line-clamp-3 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
             <a href="#" className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-800">
                View all projects →
            </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;