export interface HelpArticle {
  id: string;
  categoryId: string;
  title: string;
  excerpt?: string;
  content: string;
  steps?: {
    title: string;
    action: string;
    image?: string;
  }[];
  tags?: string[];
  isPopular?: boolean;
  readTime?: string;
}

export interface HelpCategory {
  id: string;
  title: string;
  description?: string;
}
