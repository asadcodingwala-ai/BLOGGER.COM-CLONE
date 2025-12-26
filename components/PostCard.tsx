
import React from 'react';
import { BlogPost } from '../types';

interface PostCardProps {
  post: BlogPost;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick, onEdit, onDelete }) => {
  const dateStr = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      {post.coverImage && (
        <div className="h-48 w-full overflow-hidden">
          <img 
            src={post.coverImage} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6 flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
            {post.category || 'Uncategorized'}
          </span>
          <span className="text-xs text-gray-400">•</span>
          <time className="text-xs text-gray-500">{dateStr}</time>
          {post.status === 'draft' && (
             <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded ml-auto">
              Draft
            </span>
          )}
        </div>
        
        <h2 
          className="text-2xl font-bold text-gray-900 mb-3 cursor-pointer hover:text-orange-600 transition-colors leading-tight"
          onClick={onClick}
        >
          {post.title}
        </h2>
        
        <p className="text-gray-600 mb-6 line-clamp-3 text-sm leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-2">
              <span className="text-xs font-medium text-gray-600">{post.author.charAt(0)}</span>
            </div>
            <span className="text-sm font-medium text-gray-700">{post.author}</span>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={onEdit}
              className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
              title="Edit Post"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
            <button 
              onClick={onDelete}
              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
              title="Delete Post"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
