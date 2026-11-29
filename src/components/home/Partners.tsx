import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string;
  author_name: string;
  read_time: number;
  published_at: string;
  category?: string;
  content?: string;
}

const BlogSection = () => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch blogs from MySQL database
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch only published and featured blogs for the homepage
        const response = await fetch('http://localhost/web/get_featured_blogs.php?limit=6');
        const data = await response.json();

        if (data.success && data.blogs) {
          setBlogs(data.blogs);
        } else if (data.success && data.data) {
          // Alternative endpoint structure
          setBlogs(data.data);
        } else {
          // If featured endpoint fails, try getting all blogs
          const allBlogsResponse = await fetch('http://localhost/web/get_all_blogs.php?limit=6&page=1&category=all&search=');
          const allBlogsData = await allBlogsResponse.json();

          if (allBlogsData.success && allBlogsData.data) {
            setBlogs(allBlogsData.data);
          } else {
            setError('No blogs found');
          }
        }
      } catch (error) {
        console.error('Error fetching blogs:', error);
        setError('Failed to load blogs');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleScroll = () => {
    if (scrollContainerRef.current && isMobile) {
      const scrollPosition = scrollContainerRef.current.scrollLeft;
      const cardWidth = scrollContainerRef.current.children[0]?.clientWidth || 300;
      const gap = 20; // gap between cards
      const newIndex = Math.round(scrollPosition / (cardWidth + gap));
      setActiveIndex(Math.min(newIndex, blogs.length - 1));
    }
  };

  const handleBlogClick = (slug: string) => {
    navigate(`/blog/${slug}`);
    window.scrollTo(0, 0);
  };

  const handleReadMore = () => {
    navigate('/blog');
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }).format(date);
    } catch (error) {
      return dateString;
    }
  };

  const fontStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
    
    * {
      font-family: 'Montserrat', sans-serif;
    }
    
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .line-clamp-3 {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `;

  if (loading) {
    return (
      <div className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading articles...</p>
        </div>
      </div>
    );
  }

  if (error && blogs.length === 0) {
    return (
      <div className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500">Unable to load articles. Please try again later.</p>
        </div>
      </div>
    );
  }

  if (blogs.length === 0) {
    return null;
  }

  return (
    <>
      <style>{fontStyle}</style>
      <section className="py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-white">
        <div className="mx-auto max-w-7xl">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 mb-8 md:mb-12">
            <h2 className="text-[22px] sm:text-[24px] md:text-[28px] font-semibold text-gray-800 leading-tight">
              Our Financial Knowledge Hub
            </h2>
            <button
              onClick={handleReadMore}
              className="flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 group hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] transition-all duration-200"
            >
              <span className="text-sm font-medium">Read More</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Blog Cards */}
          <div>
            <div className="relative overflow-hidden">
              <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4"
                style={{ scrollBehavior: 'smooth' }}
              >
                {blogs.map((blog, index) => (
                  <motion.article
                    key={blog.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group w-[85%] md:w-[30%] lg:w-[23%] shrink-0 snap-center bg-white rounded-2xl overflow-hidden cursor-pointer border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl"
                    onClick={() => handleBlogClick(blog.slug)}
                  >
                    <div className="block h-full">
                      <div className="relative h-[200px] overflow-hidden bg-gray-100">
                        <img
                          alt={blog.title}
                          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                          src={blog.cover_image}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://via.placeholder.com/400x200?text=Blog+Image';
                          }}
                          loading="lazy"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 to-transparent"></div>
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white rounded-lg text-xs font-medium text-white group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                            {blog.category || 'Finance'}
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="text-sm font-semibold text-gray-800 mb-3 leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                          {blog.title}
                        </h3>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{blog.author_name}</span>
                          <span>{formatDate(blog.published_at)}</span>
                        </div>
                        {blog.read_time && (
                          <div className="mt-2 text-xs text-gray-400">
                            {blog.read_time} min read
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Mobile Dots Indicator */}
            {isMobile && blogs.length > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                {blogs.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (scrollContainerRef.current) {
                        const cardWidth = scrollContainerRef.current.children[0]?.clientWidth || 300;
                        const gap = 20; // gap between cards
                        scrollContainerRef.current.scrollTo({
                          left: idx * (cardWidth + gap),
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-6 bg-blue-600' : 'w-2 bg-gray-300'
                      }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogSection;