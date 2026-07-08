import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";

import { helpCategories, helpArticles } from "./data/articles";
import ArticleView from "./components/ArticleView";
import Header from "./components/Header";
import Footer from "./components/Footer";

function ArticleRouteWrapper({ onSelectArticle }: { onSelectArticle: (id: number) => void }) {
  const { categoryId, articleParam } = useParams();
  
  const numericId = articleParam ? parseInt(articleParam.split('-')[0], 10) : NaN;
  const activeArticle = helpArticles.find(art => art.id === numericId) || null;

  if (!activeArticle) {
    return <Navigate to="/help/getting-started/article/1001-login" replace />;
  }

  if (activeArticle.categoryId !== categoryId || articleParam !== `${activeArticle.id}-${activeArticle.slug}`) {
    return <Navigate to={`/help/${activeArticle.categoryId}/article/${activeArticle.id}-${activeArticle.slug}`} replace />;
  }

  return (
    <ArticleView
      article={activeArticle}
      onSelectArticle={onSelectArticle}
      allArticles={helpArticles}
      categories={helpCategories}
    />
  );
}

function LegacyRedirect() {
  const { categoryId, articleSlug } = useParams();
  const slugToMatch = articleSlug || categoryId;
  const article = helpArticles.find(a => a.slug === slugToMatch);
  
  if (article) {
    return <Navigate to={`/help/${article.categoryId}/article/${article.id}-${article.slug}`} replace />;
  }
  
  return <Navigate to="/help/getting-started/article/1001-login" replace />;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const handleSelectArticle = (articleId: number) => {
    const art = helpArticles.find(a => a.id === articleId);
    if (art) {
      navigate(`/help/${art.categoryId}/article/${art.id}-${art.slug}`);
    }
  };

  return (
    <div>
      <div className={`min-h-screen bg-[#fafafa] text-[#374151] font-sans flex flex-col antialiased transition-all duration-300`}>
        
        <Header />

        <main className="flex-1 w-full bg-transparent">
          <Routes>
            <Route path="/help/:categoryId/article/:articleParam" element={<ArticleRouteWrapper onSelectArticle={handleSelectArticle} />} />
            
            <Route path="/:categoryId/:articleSlug" element={<LegacyRedirect />} />
            <Route path="/:articleSlug" element={<LegacyRedirect />} />
            
            <Route path="*" element={<Navigate to="/help/getting-started/article/1001-login" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}
