
import React, { useState, useEffect } from 'react';
import { BlogPost } from '../types';
import { geminiService } from '../services/geminiService';

interface PostEditorProps {
  initialPost?: BlogPost;
  onSave: (post: Partial<BlogPost>) => void;
  onCancel: () => void;
}

const PostEditor: React.FC<PostEditorProps> = ({ initialPost, onSave, onCancel }) => {
  const [title, setTitle] = useState(initialPost?.title || '');
  const [content, setContent] = useState(initialPost?.content || '');
  const [category, setCategory] = useState(initialPost?.category || 'General');
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || '');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');

  const handleAiGenerate = async () => {
    if (!aiPrompt) return;
    setIsAiLoading(true);
    try {
      const generated = await geminiService.generateBlogPost(aiPrompt);
      setTitle(generated.title || title);
      setExcerpt(generated.excerpt || excerpt);
      setContent(generated.content || content);
      setAiPrompt('');
    } catch (error) {
      console.error("AI Error:", error);
      alert("Failed to generate content. Check your API key.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleRefine = async () => {
    if (!content) return;
    setIsAiLoading(true);
    try {
      const refined = await geminiService.refineText(content, "improve the flow and vocabulary");
      setContent(refined || content);
    } catch (error) {
      alert("Refining failed.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h2 className="text-xl font-bold text-gray-900">
          {initialPost ? 'Edit Post' : 'Create New Post'}
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white border border-gray-300 rounded-md shadow-sm"
          >
            Cancel
          </button>
          <button 
            onClick={() => onSave({ title, content, category, excerpt, status: 'published' })}
            className="px-4 py-2 text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 rounded-md shadow-sm"
          >
            Publish
          </button>
        </div>
      </div>

      <div className="p-8 max-w-4xl mx-auto space-y-6">
        {/* AI Assist Tool */}
        <div className="bg-orange-50 border border-orange-100 rounded-lg p-4">
          <label className="block text-xs font-bold text-orange-700 uppercase mb-2">AI Content Assistant</label>
          <div className="flex gap-2">
            <input 
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Enter a topic for AI to draft a post..."
              className="flex-1 px-3 py-2 border border-orange-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              disabled={isAiLoading}
            />
            <button 
              onClick={handleAiGenerate}
              disabled={isAiLoading || !aiPrompt}
              className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-orange-700 disabled:opacity-50 flex items-center gap-2"
            >
              {isAiLoading ? 'Working...' : 'Draft with Gemini'}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Post Title</label>
          <input 
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-3xl font-bold bg-transparent border-none focus:ring-0 placeholder-gray-300 p-0 mb-4"
            placeholder="Engaging Title..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm py-2"
            >
              <option>General</option>
              <option>Technology</option>
              <option>Lifestyle</option>
              <option>Travel</option>
              <option>Cooking</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt (Short Summary)</label>
            <input 
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm py-2"
              placeholder="A brief summary for the feed..."
            />
          </div>
        </div>

        <div className="relative">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">Body Content</label>
            <button 
              onClick={handleRefine}
              disabled={isAiLoading || !content}
              className="text-xs text-orange-600 hover:text-orange-800 font-semibold flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Polish with AI
            </button>
          </div>
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[400px] rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 font-serif leading-relaxed text-lg p-4"
            placeholder="Start writing your story here..."
          />
        </div>
      </div>
    </div>
  );
};

export default PostEditor;
