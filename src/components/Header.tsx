import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, Search, FileText, SearchX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { helpArticles } from "../data/articles";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const navigate = useNavigate();

  const handleSelectArticle = (articleId: number) => {
    const art = helpArticles.find((a) => a.id === articleId);
    if (art) {
      navigate(`/help/${art.categoryId}/article/${art.id}-${art.slug}`);
      setSearchQuery("");
      setIsSearchFocused(false);
    }
  };

  const searchResults = helpArticles.filter(
    (art) =>
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (art.excerpt && art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#e5e7eb] shadow-sm transition-colors duration-300">
      <div className="flex items-center px-4 md:px-6 py-1.5 justify-between">
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            className="p-2.5 hover:bg-gray-100 rounded-full transition-colors flex lg:hidden items-center justify-center min-w-[44px] min-h-[44px] active:scale-95"
            aria-label="Open main menu"
            onClick={() => document.dispatchEvent(new CustomEvent('openSidebar'))}
          >
            <Menu className="w-6 h-6 text-[#4b5563]" />
          </button>
          <span 
            onClick={() => navigate("/help/getting-started/article/1001-login")}
            className="cursor-pointer transition-transform hover:scale-[1.02] flex items-center min-h-[44px]"
            role="link"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') navigate("/help/getting-started/article/1001-login"); }}
            aria-label="Matrix Vault Home"
          >
            <img src="/images/branding/matrix_vault_logo.png" alt="Matrix Vault" className="h-8 sm:h-9 w-auto object-contain" />
          </span>
        </div>
        
        <div className="flex-1 max-w-3xl mx-4 lg:mx-12 relative">
          <div className={`relative bg-[#f3f4f6] focus-within:bg-white focus-within:shadow-md focus-within:border-transparent rounded-full flex items-center px-4 py-1.5 sm:py-2 border border-transparent transition-all z-50 ${isSearchFocused ? 'ring-2 ring-red-500/20' : ''}`}>
             <Search className="w-5 h-5 text-[#4b5563]" aria-hidden="true" />
             <input 
               data-loom-hide="true"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               onFocus={() => setIsSearchFocused(true)}
               onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
               placeholder="Describe your issue" 
               aria-label="Search help articles"
               className="bg-transparent border-none outline-none ml-4 w-full text-base text-[#111827] placeholder:text-[#4b5563] min-h-[30px]" 
             />
          </div>

          <AnimatePresence>
            {searchQuery && isSearchFocused && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-14 left-0 right-0 bg-white border border-[#e5e7eb] rounded-xl shadow-xl overflow-hidden z-40 max-h-[400px] overflow-y-auto"
                role="listbox"
              >
                {searchResults.length > 0 ? (
                  <div className="p-2">
                    {searchResults.map(art => {
                      const highlightText = (text: string, highlight: string) => {
                        if (!highlight.trim()) return <span>{text}</span>;
                        const regex = new RegExp(`(${highlight})`, 'gi');
                        const parts = text.split(regex);
                        return (
                          <span>
                            {parts.map((part, i) => 
                              regex.test(part) ? <mark key={i} className="bg-yellow-200 text-gray-900 rounded-sm px-0.5">{part}</mark> : part
                            )}
                          </span>
                        );
                      };
                      
                      return (
                        <div 
                          key={art.id} 
                          onClick={() => handleSelectArticle(art.id)}
                          role="option"
                          aria-selected={false}
                          className="flex items-start gap-3 p-3 hover:bg-red-50 rounded-lg cursor-pointer transition-colors active:bg-red-100 min-h-[44px]"
                        >
                          <FileText className="w-5 h-5 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <h4 className="text-sm font-medium text-gray-900">{highlightText(art.title, searchQuery)}</h4>
                            {art.excerpt && <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{highlightText(art.excerpt, searchQuery)}</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                      <SearchX className="w-8 h-8 text-gray-400" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 mb-1">No results found</h3>
                    <p className="text-xs text-gray-500 max-w-[250px]">We couldn't find anything matching "{searchQuery}". Try different keywords.</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
           <button 
             className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center text-white text-sm font-bold ml-2 cursor-pointer shadow-sm hover:shadow-md transition-all active:scale-95 min-w-[36px] min-h-[36px]"
             aria-label="User profile menu"
           >
              V
           </button>
        </div>
      </div>
    </header>
  );
}
