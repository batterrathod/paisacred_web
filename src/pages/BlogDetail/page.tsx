import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Breadcrumb from '../../components/layout/Breadcrumb';

interface Blog {
  id: number;
  title: string;
  slug: string;
  category?: string;
  cover_image: string;
  author_name: string;
  published_at: string;
  excerpt: string;
  content?: string;
  read_time?: number;
  meta_title?: string;
  meta_description?: string;
}

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`http://localhost/web/get_blog.php?slug=${slug}`);
        const data = await response.json();

        if (data.success && data.blog) {
          setBlog(data.blog);
          document.title = data.blog.meta_title || `${data.blog.title} | PaisaCred`;

          // Update meta description for SEO
          if (data.blog.meta_description) {
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) {
              metaDesc.setAttribute('content', data.blog.meta_description);
            }
          }

          if (data.blog.category) {
            await fetchRelatedBlogs(data.blog.category, data.blog.id);
          }
        } else {
          navigate('/blog');
        }
      } catch (error) {
        console.error('Error fetching blog:', error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }

    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [slug, navigate]);

  const fetchRelatedBlogs = async (category: string, currentId: number) => {
    try {
      const response = await fetch(`http://localhost/web/get_related_blogs.php?category=${encodeURIComponent(category)}&exclude=${currentId}&limit=3`);
      const data = await response.json();
      if (data.success && data.blogs) {
        setRelatedBlogs(data.blogs);
      }
    } catch (error) {
      console.error('Error fetching related blogs:', error);
    }
  };

  const handleBlogClick = (blogSlug: string) => {
    navigate(`/blog/${blogSlug}`);
    window.scrollTo(0, 0);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  const fontStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
    
    * {
      font-family: 'Montserrat', sans-serif;
    }
    
    .blog-content {
      font-size: 16px;
      line-height: 1.8;
      color: #4a5568;
    }
    
    .blog-content h2 {
      font-size: 28px;
      font-weight: 700;
      color: #1a2c4e;
      margin: 32px 0 16px;
    }
    
    .blog-content h3 {
      font-size: 22px;
      font-weight: 600;
      color: #1a2c4e;
      margin: 24px 0 12px;
    }
    
    .blog-content h4 {
      font-size: 18px;
      font-weight: 600;
      color: #1a2c4e;
      margin: 20px 0 10px;
    }
    
    .blog-content p {
      margin-bottom: 20px;
    }
    
    .blog-content ul, .blog-content ol {
      margin: 16px 0;
      padding-left: 24px;
    }
    
    .blog-content li {
      margin-bottom: 8px;
    }
    
    .blog-content a {
      color: #3b82f6;
      text-decoration: none;
      font-weight: 500;
    }
    
    .blog-content a:hover {
      text-decoration: underline;
    }
    
    .blog-content img {
      max-width: 100%;
      height: auto;
      border-radius: 12px;
      margin: 24px 0;
    }
    
    .blog-content blockquote {
      border-left: 4px solid #3b82f6;
      padding-left: 20px;
      margin: 24px 0;
      font-style: italic;
      color: #4a5568;
      background-color: #f7fafc;
      padding: 16px 20px;
      border-radius: 8px;
    }
    
    .blog-content code {
      background-color: #f1f5f9;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: monospace;
      font-size: 14px;
    }
    
    .blog-content pre {
      background-color: #1e293b;
      color: #e2e8f0;
      padding: 16px;
      border-radius: 8px;
      overflow-x: auto;
      margin: 20px 0;
    }
    
    .blog-content pre code {
      background-color: transparent;
      color: inherit;
      padding: 0;
    }
    
    .blog-content table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    
    .blog-content th, .blog-content td {
      border: 1px solid #e2e8f0;
      padding: 12px;
      text-align: left;
    }
    
    .blog-content th {
      background-color: #f8fafc;
      font-weight: 600;
    }
    
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .fade-in {
      animation: fadeIn 0.5s ease-out;
    }
  `;

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500">Loading article...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!blog) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Article Not Found</h1>
            <p className="text-gray-600 mb-6">The article you're looking for doesn't exist or has been moved.</p>
            <button
              onClick={() => navigate('/blog')}
              className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
            >
              Browse All Articles
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <style>{fontStyle}</style>
      <Header />

      <main className="bg-gray-50 min-h-screen">
        <div className="bg-white">
          <Breadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: blog.title }]} />
        </div>
        {/* Hero Section with Enhanced Image */}
        <div className="relative h-96 md:h-[500px] lg:h-[600px] overflow-hidden bg-gray-900">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          <img
            src={blog.cover_image}
            alt={blog.title}
            className={`w-full h-full object-cover object-center transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/1200x600?text=Blog+Cover';
              setImageLoaded(true);
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30"></div>

          <div className="absolute bottom-0 left-0 right-0 text-white pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto animate-fadeIn">
              {blog.category && (
                <div className="inline-block px-3 py-1 bg-blue-600 rounded-full text-xs font-semibold mb-4 backdrop-blur-sm">
                  {blog.category}
                </div>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                {blog.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-200">
                <span>By {blog.author_name}</span>
                <span>•</span>
                <span>{formatDate(blog.published_at)}</span>
                {blog.read_time && (
                  <>
                    <span>•</span>
                    <span>{blog.read_time} min read</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 fade-in">
          <article className="bg-white rounded-2xl shadow-lg p-6 md:p-8 lg:p-10">
            {blog.excerpt && !blog.content && (
              <div className="mb-8 pb-8 border-b border-gray-200">
                <p className="text-lg text-gray-600 italic leading-relaxed">
                  {blog.excerpt}
                </p>
              </div>
            )}

            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: blog.content || blog.excerpt || '<p>Content coming soon...</p>' }}
            />
          </article>

          {/* Share Section */}
          <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white rounded-xl p-6 shadow-md">
            <div className="text-gray-700 font-semibold">Share this article:</div>
            <div className="flex gap-3">
              <button
                onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`, '_blank')}
                className="w-10 h-10 bg-[#1877f2] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200"
                aria-label="Share on Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </button>
              <button
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${window.location.href}`, '_blank')}
                className="w-10 h-10 bg-[#1da1f2] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200"
                aria-label="Share on Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </button>
              <button
                onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`, '_blank')}
                className="w-10 h-10 bg-[#0077b5] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200"
                aria-label="Share on LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
                </svg>
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link copied to clipboard!');
                }}
                className="w-10 h-10 bg-gray-600 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200"
                aria-label="Copy link"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1M8 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M8 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m0 0h2a2 2 0 0 1 2 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Related Articles */}
          {relatedBlogs.length > 0 && (
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedBlogs.map((related) => (
                  <div
                    key={related.id}
                    onClick={() => handleBlogClick(related.slug)}
                    className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={related.cover_image}
                        alt={related.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/400x250?text=Article';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      {related.category && (
                        <div className="absolute bottom-3 left-3">
                          <span className="px-2 py-1 bg-blue-600 rounded-md text-xs font-semibold text-white">
                            {related.category}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition">
                        {related.title}
                      </h4>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{related.author_name}</span>
                        <span>{formatDate(related.published_at)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default BlogDetail;