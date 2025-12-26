
import React from 'react';
import { BlogPost } from '../types';

interface PostViewProps {
  post: BlogPost;
  onBack: () => void;
}

const PostView: React.FC<PostViewProps> = ({ post, onBack }) => {
  const dateStr = new Date(post.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <article className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-50 flex items-center">
        <button 
          onClick={onBack}
          className="p-2 text-gray-400 hover:text-orange-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <span className="text-sm text-gray-400 font-medium ml-2">Back to Feed</span>
      </div>

      <div className="p-8 md:p-12">
        <header className="mb-10 text-center">
          <div className="inline-block px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            {post.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6 serif">
            {post.title}
          </h1>
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                {post.author.charAt(0)}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-gray-900">{post.author}</p>
                <p className="text-xs text-gray-500">{dateStr}</p>
              </div>
            </div>
          </div>
        </header>

        {post.coverImage && (
          <div className="mb-12 -mx-8 md:-mx-12 h-64 md:h-[450px] overflow-hidden">
            <img 
              src={post.coverImage} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="prose prose-lg max-w-none text-gray-800 serif">
          {post.content.split('\n').map((para, i) => (
            para.trim() ? <p key={i} className="mb-6 leading-relaxed text-xl">{para}</p> : <br key={i} />
          ))}
        </div>
      </div>
    </article>
  );
};

export default PostView;
