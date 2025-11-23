import React from 'react';
import { PORTFOLIO_OWNER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 py-8 border-t border-slate-200">
      <div className="container mx-auto px-4 text-center">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} {PORTFOLIO_OWNER}. All rights reserved. Built with React & Gemini.
        </p>
      </div>
    </footer>
  );
};

export default Footer;