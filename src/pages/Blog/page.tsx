import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Breadcrumb from "../../components/layout/Breadcrumb";

type Blog = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string;
  author_name: string;
  read_time: number;
  published_at: string;
  category?: string;
};

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [allBlogs, setAllBlogs] = useState<Blog[]>([]); // Store all blogs for category filtering
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState<string[]>(['all']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Format date function
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  // Fetch blogs based on page, category, and search
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `http://localhost/web/get_all_blogs.php?page=${page}&limit=9&category=${selectedCategory}&search=${encodeURIComponent(search)}`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
          setBlogs(data.data || []);
          setTotalPages(data.pagination?.total_pages || 1);

          // Set categories from API response
          if (data.categories && data.categories.length > 0) {
            setCategories(['all', ...data.categories]);
          }
        } else {
          setError(data.error || 'Failed to fetch blogs');
        }
      } catch (error) {
        console.error('Error fetching blogs:', error);
        setError('Unable to load blogs. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [page, selectedCategory, search]);

  // Fetch all blogs for category-wise display (alternative approach)
  useEffect(() => {
    const fetchAllBlogs = async () => {
      try {
        const response = await fetch(`http://localhost/web/get_all_blogs.php?limit=100&category=all&search=`);
        const data = await response.json();
        if (data.success) {
          setAllBlogs(data.data || []);
        }
      } catch (error) {
        console.error('Error fetching all blogs:', error);
      }
    };

    fetchAllBlogs();
  }, []);

  const latestBlog = blogs[0];
  const remainingBlogs = blogs.slice(1);

  // Group blogs by category for category-wise display
  const blogsByCategory = remainingBlogs.reduce((acc, blog) => {
    const category = blog.category || 'Uncategorized';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(blog);
    return acc;
  }, {} as Record<string, Blog[]>);

  const fontStyle = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap');
    * {
      font-family: 'Montserrat', sans-serif;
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

  return (
    <>
      <style>{fontStyle}</style>
      <div className="bg-white overflow-x-hidden">
        <Header />

        <main className="pb-12">
          <Breadcrumb items={[{ label: "Blog" }]} />
          {/* Hero Section */}
          <section className="mx-auto max-w-6xl px-6 text-center mt-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800">
              Insights & Guides
            </h1>
            <p className="mt-4 text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
              Smart reads on finance, credit & money decisions.
            </p>
          </section>

          {/* Search & Filter */}
          <section className="mx-auto mt-10 max-w-6xl px-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search blogs..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-full border border-gray-300 px-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setPage(1);
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    {category === 'all' ? 'All Posts' : category}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Error Message */}
          {error && (
            <section className="mx-auto mt-10 max-w-6xl px-6">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                <p className="text-red-600">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  Try Again
                </button>
              </div>
            </section>
          )}

          {/* Loading State */}
          {loading && (
            <section className="mx-auto mt-20 max-w-6xl px-6">
              <div className="flex justify-center items-center py-20">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            </section>
          )}

          {/* Latest Blog Banner - Only show when no search and all categories selected */}
          {!loading && !error && latestBlog && !search && selectedCategory === 'all' && (
            <section className="mx-auto mt-16 max-w-6xl px-6">
              <Link
                to={`/blog/${latestBlog.slug}`}
                className="group grid gap-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-6 lg:grid-cols-2 hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={latestBlog.cover_image}
                  alt={latestBlog.title}
                  className="h-[280px] w-full rounded-xl object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Blog+Cover';
                  }}
                />
                <div className="flex flex-col justify-center">
                  <span className="mb-3 inline-block text-sm font-semibold text-blue-600">
                    Latest Article
                  </span>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {latestBlog.title}
                  </h2>
                  <p className="mt-4 text-gray-500 line-clamp-3">
                    {latestBlog.excerpt}
                  </p>
                  <div className="mt-6 flex items-center gap-4 text-sm text-gray-400">
                    <span>{latestBlog.author_name}</span>
                    <span>•</span>
                    <span>{latestBlog.read_time} min read</span>
                    <span>•</span>
                    <span>{formatDate(latestBlog.published_at)}</span>
                  </div>
                </div>
              </Link>
            </section>
          )}

          {/* Category-wise Blog Display */}
          {!loading && !error && selectedCategory === 'all' && !search && (
            <section className="mx-auto max-w-6xl px-6 py-16">
              {Object.entries(blogsByCategory).map(([category, categoryBlogs]) => (
                <div key={category} className="mb-16">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4">
                      {category}
                    </h2>
                    <button
                      onClick={() => setSelectedCategory(category)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
                    >
                      View All →
                    </button>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {categoryBlogs.slice(0, 3).map((blog) => (
                      <Link
                        key={blog.id}
                        to={`/blog/${blog.slug}`}
                        className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                      >
                        <div className="relative h-56 overflow-hidden">
                          <img
                            src={blog.cover_image}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            onError={(e) => {
                              e.currentTarget.src = 'https://via.placeholder.com/400x250?text=Blog';
                            }}
                          />
                          <div className="absolute top-3 left-3">
                            <span className="px-2 py-1 bg-blue-600 rounded-md text-xs font-semibold text-white">
                              {blog.category}
                            </span>
                          </div>
                        </div>
                        <div className="p-5">
                          <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {blog.title}
                          </h3>
                          <p className="mt-3 text-sm text-gray-500 line-clamp-3">
                            {blog.excerpt}
                          </p>
                          <div className="mt-4 flex items-center gap-3 text-xs text-gray-400">
                            <span>{blog.author_name}</span>
                            <span>•</span>
                            <span>{blog.read_time} min read</span>
                            <span>•</span>
                            <span>{formatDate(blog.published_at)}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Blog Grid - When category is selected or search is active */}
          {!loading && !error && (selectedCategory !== 'all' || search) && (
            <section className="mx-auto max-w-6xl px-6 py-16">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">
                  {search ? `Search Results: "${search}"` : `Posts in ${selectedCategory}`}
                </h2>
                <p className="text-gray-500 mt-2">Showing {blogs.length} articles</p>
              </div>

              {remainingBlogs.length > 0 ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {remainingBlogs.map((blog) => (
                    <Link
                      key={blog.id}
                      to={`/blog/${blog.slug}`}
                      className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={blog.cover_image}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/400x250?text=Blog';
                          }}
                        />
                        {blog.category && (
                          <div className="absolute top-3 left-3">
                            <span className="px-2 py-1 bg-blue-600 rounded-md text-xs font-semibold text-white">
                              {blog.category}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="mt-3 text-sm text-gray-500 line-clamp-3">
                          {blog.excerpt}
                        </p>
                        <div className="mt-4 flex items-center gap-3 text-xs text-gray-400">
                          <span>{blog.author_name}</span>
                          <span>•</span>
                          <span>{blog.read_time} min read</span>
                          <span>•</span>
                          <span>{formatDate(blog.published_at)}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <svg
                    className="w-24 h-24 mx-auto text-gray-300 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">No articles found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && !loading && (
                <div className="mt-16 flex justify-center gap-3">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                    className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${page === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white'
                      }`}
                  >
                    ← Previous
                  </button>
                  <span className="px-4 py-2 text-sm text-gray-600">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${page === totalPages
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white'
                      }`}
                  >
                    Next →
                  </button>
                </div>
              )}
            </section>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}