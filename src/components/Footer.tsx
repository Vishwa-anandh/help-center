import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-transparent border-t border-[#e5e7eb] py-6 text-[12px] text-[#4b5563] hidden md:block mt-auto" role="contentinfo">
      <div className="max-w-full mx-auto px-4 md:px-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span>©2026 Maitsys</span>
            <a href="#" className="hover:text-[#111827] hover:underline min-h-[44px] flex items-center">Privacy Policy</a>
            <a href="#" className="hover:text-[#111827] hover:underline min-h-[44px] flex items-center">Terms of Service</a>
            <button 
              className="flex items-center gap-1 hover:text-[#111827] hover:underline transition-colors active:scale-95 min-h-[44px]"
              aria-label="Open Maitsys One external site"
            >
              Maitsys One <ExternalLink className="w-[14px] h-[14px]" aria-hidden="true" />
            </button>
          </div>
      </div>
    </footer>
  );
}
