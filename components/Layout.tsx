
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (view: 'home' | 'editor' | 'view', postId?: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-orange-600 p-2 rounded mr-3">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">GeminiScribe</h1>
          </div>
          
          <nav className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('home')}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 transition-colors"
            >
              Feed
            </button>
            <button 
              onClick={() => onNavigate('editor')}
              className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700 transition-colors shadow-sm"
            >
              New Post
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} GeminiScribe Blogging Platform. Powered by AI.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
