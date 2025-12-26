
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import PostCard from './components/PostCard';
import PostEditor from './components/PostEditor';
import PostView from './components/PostView';
import { BlogPost } from './types';

const INITIAL_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of AI in Blogging',
    excerpt: 'How generative models are changing the way we tell stories and share information online.',
    content: `Artificial intelligence is no longer a thing of the future; it's here, and it's transforming the blogging landscape. 

From generating topic ideas to drafting entire articles, tools like Gemini are helping creators focus on the core narrative while handling the tedious parts of content production.

In this post, we explore the benefits and ethical considerations of using AI for creative writing. We also look at how human-AI collaboration is producing some of the most engaging content on the web today.

The key is balance—using technology to enhance human creativity, not replace it.`,
    author: 'Admin',
    category: 'Technology',
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000 * 2,
    status: 'published',
    coverImage: 'https://picsum.photos/seed/tech/800/400'
  },
  {
    id: '2',
    title: 'Minimalist Travel: Pack Less, Experience More',
    excerpt: 'A guide to exploring the world with nothing but a carry-on bag and an open mind.',
    content: `Travel is often burdened by the things we bring with us. But what if we left the "just in case" items at home?

Minimalist travel isn't just about packing light; it's about a mindset of flexibility and immersion. By carrying less, you move faster, save money on baggage fees, and focus more on the environment around you.

The essentials are fewer than you think: a few quality clothing items, basic toiletries, and a reliable camera.

Embracing the unknown becomes easier when you're not literally weighed down by luggage.`,
    author: 'Traveler Jane',
    category: 'Travel',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000,
    status: 'published',
    coverImage: 'https://picsum.photos/seed/travel/800/400'
  }
];

type ViewState = {
  type: 'home' | 'editor' | 'view';
  postId?: string;
};

const App: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('gemini-scribe-posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });
  
  const [view, setView] = useState<ViewState>({ type: 'home' });

  useEffect(() => {
    localStorage.setItem('gemini-scribe-posts', JSON.stringify(posts));
  }, [posts]);

  const handleNavigate = (type: ViewState['type'], postId?: string) => {
    setView({ type, postId });
    window.scrollTo(0, 0);
  };

  const handleSavePost = (data: Partial<BlogPost>) => {
    if (view.postId) {
      // Edit existing
      setPosts(prev => prev.map(p => p.id === view.postId ? { ...p, ...data, updatedAt: Date.now() } as BlogPost : p));
    } else {
      // Create new
      const newPost: BlogPost = {
        id: Math.random().toString(36).substr(2, 9),
        title: data.title || 'Untitled',
        content: data.content || '',
        excerpt: data.excerpt || '',
        category: data.category || 'General',
        author: 'Guest Author',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        status: data.status || 'draft',
        coverImage: `https://picsum.photos/seed/${Math.random()}/800/400`
      };
      setPosts(prev => [newPost, ...prev]);
    }
    handleNavigate('home');
  };

  const handleDeletePost = (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts(prev => prev.filter(p => p.id !== id));
    }
  };

  const currentPost = posts.find(p => p.id === view.postId);

  return (
    <Layout onNavigate={(v, id) => handleNavigate(v, id)}>
      {view.type === 'home' && (
        <div className="space-y-12">
          <section className="text-center py-12">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4 sm:text-5xl">Your Stories Matter.</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Share your thoughts, experiences, and creativity with the world using our AI-enhanced blogging engine.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map(post => (
              <PostCard 
                key={post.id} 
                post={post} 
                onClick={() => handleNavigate('view', post.id)}
                onEdit={() => handleNavigate('editor', post.id)}
                onDelete={() => handleDeletePost(post.id)}
              />
            ))}
            {posts.length === 0 && (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200 rounded-xl">
                <p className="text-gray-400 text-lg">No posts yet. Start your journey!</p>
                <button 
                  onClick={() => handleNavigate('editor')}
                  className="mt-4 text-orange-600 font-bold hover:underline"
                >
                  Create your first post &rarr;
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {view.type === 'editor' && (
        <PostEditor 
          initialPost={currentPost}
          onSave={handleSavePost}
          onCancel={() => handleNavigate('home')}
        />
      )}

      {view.type === 'view' && currentPost && (
        <PostView 
          post={currentPost} 
          onBack={() => handleNavigate('home')} 
        />
      )}
    </Layout>
  );
};

export default App;
