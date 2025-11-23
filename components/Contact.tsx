import React from 'react';
import { SOCIALS, Icons } from '../constants';
import { SectionId } from '../types';

const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Contact Info */}
          <div className="bg-indigo-600 p-10 md:w-2/5 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-4">Let's chat.</h3>
              <p className="text-indigo-100 mb-8 leading-relaxed">
                I'm currently open for freelance projects and new opportunities. Tell me about your project!
              </p>
              
              <div className="space-y-4">
                <a href="mailto:hello@example.com" className="flex items-center space-x-3 text-indigo-100 hover:text-white transition-colors">
                  <Icons.Mail className="w-5 h-5" />
                  <span>hello@example.com</span>
                </a>
              </div>
            </div>

            <div className="mt-12">
                <p className="text-indigo-200 text-sm mb-4">Connect with me</p>
                <div className="flex space-x-4">
                    {SOCIALS.map((social) => {
                         const IconComp = social.icon === 'github' ? Icons.Github : social.icon === 'linkedin' ? Icons.Linkedin : social.icon === 'twitter' ? Icons.Twitter : Icons.Mail;
                         return (
                            <a key={social.platform} href={social.url} className="p-2 bg-indigo-700 rounded-full hover:bg-indigo-500 transition-colors">
                                <IconComp className="w-5 h-5 text-white" />
                            </a>
                         )
                    })}
                </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-10 md:w-3/5 bg-slate-900">
             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-2 gap-6">
                 <div className="col-span-2 md:col-span-1">
                   <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                   <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="John Doe" />
                 </div>
                 <div className="col-span-2 md:col-span-1">
                   <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                   <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="john@example.com" />
                 </div>
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                   <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="Project Inquiry" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                 <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="Tell me about your project..."></textarea>
               </div>
               <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2">
                 <span>Send Message</span>
                 <Icons.Send className="w-4 h-4" />
               </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;