
export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  createdAt: number;
  updatedAt: number;
  category: string;
  coverImage?: string;
  status: 'draft' | 'published';
}

export interface User {
  name: string;
  avatar: string;
}
