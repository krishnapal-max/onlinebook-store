import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getBooks } from '../api/api';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import { FiGrid, FiList, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Home = () => {
  const [searchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0
  });
  const [viewMode, setViewMode] = useState('grid');

  // Static hero image
  const heroImage = 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&h=400&fit=crop';

  const currentPage = parseInt(searchParams.get('page')) || 1;
  const sort = searchParams.get('sort') || 'newest';

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        const params = {
          page: currentPage,
          limit: 12,
          search: searchParams.get('search') || '',
          category: searchParams.get('category') || '',
          author: searchParams.get('author') || '',
          minPrice: searchParams.get('minPrice') || '',
          maxPrice: searchParams.get('maxPrice') || '',
          sort: sort === 'newest' ? '' : sort
        };
        
        // Remove empty params
        Object.keys(params).forEach(key => {
          if (!params[key]) delete params[key];
        });

        const { data } = await getBooks(params);
        setBooks(data.data);
        setPagination({
          page: data.pagination.page,
          pages: data.pagination.pages,
          total: data.pagination.total
        });
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [searchParams, currentPage, sort]);

  const renderPagination = () => {
    const pages = [];
    const totalPages = pagination.pages;
    const current = pagination.page;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (current > 3) pages.push('...');
      
      const start = Math.max(2, current - 1);
      const end = Math.min(totalPages - 1, current + 1);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (current < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section - Static */}
      <div className="relative rounded-2xl overflow-hidden mb-8 shadow-xl">
        <div 
          className="relative h-64 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 flex flex-col justify-center px-8">
            <h1 className="text-4xl font-bold text-white mb-2">Discover Your Next Great Read</h1>
            <p className="text-lg text-gray-200 mb-6">
              Explore our collection of {pagination.total}+ books across various categories
            </p>
            <div className="max-w-xl">
              <SearchBar placeholder="Search by title, author, or category..." />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 lg:max-h-[calc(100vh-8rem)] overflow-y-auto">
            <FilterPanel />
          </div>
        </aside>

        {/* Book Grid */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <p className="text-gray-600">
                Showing {books.length} of {pagination.total} books
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              {/* Sort Dropdown */}
              <select
                value={sort}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams);
                  if (e.target.value !== 'newest') {
                    params.set('sort', e.target.value);
                  } else {
                    params.delete('sort');
                  }
                  params.delete('page');
                  window.location.href = `/?${params.toString()}`;
                }}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="title-asc">Title: A to Z</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'bg-white text-gray-600'}`}
                >
                  <FiGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'bg-white text-gray-600'}`}
                >
                  <FiList className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="spinner"></div>
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No books found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          ) : (
            <>
              {/* Grid View */}
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : ''}`}>
                {books.map((book) => (
                  <BookCard key={book._id} book={book} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex justify-center items-center space-x-2 mt-8">
                  <button
                    onClick={() => {
                      const params = new URLSearchParams(searchParams);
                      params.set('page', Math.max(1, currentPage - 1).toString());
                      window.location.href = `/?${params.toString()}`;
                    }}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    <FiChevronLeft className="w-5 h-5" />
                  </button>
                  
                  {renderPagination().map((page, index) => (
                    page === '...' ? (
                      <span key={index} className="px-3 py-2">...</span>
                    ) : (
                      <button
                        key={index}
                        onClick={() => {
                          const params = new URLSearchParams(searchParams);
                          params.set('page', page.toString());
                          window.location.href = `/?${params.toString()}`;
                        }}
                        className={`px-3 py-2 rounded-lg ${
                          currentPage === page
                            ? 'bg-primary-600 text-white'
                            : 'border border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        {page}
                      </button>
                    )
                  ))}
                  
                  <button
                    onClick={() => {
                      const params = new URLSearchParams(searchParams);
                      params.set('page', Math.min(pagination.pages, currentPage + 1).toString());
                      window.location.href = `/?${params.toString()}`;
                    }}
                    disabled={currentPage === pagination.pages}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    <FiChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;

