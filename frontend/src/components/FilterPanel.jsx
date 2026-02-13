import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getCategories } from '../api/api';
import { FiChevronDown, FiChevronUp, FiX } from 'react-icons/fi';

const FilterPanel = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [expanded, setExpanded] = useState({
    category: true,
    price: true,
    author: false
  });
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    author: searchParams.get('author') || ''
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await getCategories();
        setCategories(data.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Update URL params
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      author: ''
    });
    setSearchParams({});
  };

  const hasActiveFilters = Object.values(filters).some(v => v);

  return (
    <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center space-x-1"
          >
            <FiX className="w-4 h-4" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <button
          onClick={() => setExpanded({ ...expanded, category: !expanded.category })}
          className="flex items-center justify-between w-full text-left font-medium text-gray-700 mb-2"
        >
          <span>Category</span>
          {expanded.category ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expanded.category && (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={filters.category === ''}
                onChange={() => handleFilterChange('category', '')}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-gray-600 text-sm">All Categories</span>
            </label>
            {categories.map((cat) => (
              <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === cat}
                  onChange={() => handleFilterChange('category', cat)}
                  className="text-primary-600 focus:ring-primary-500"
                />
                <span className="text-gray-600 text-sm">{cat}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="mb-4">
        <button
          onClick={() => setExpanded({ ...expanded, price: !expanded.price })}
          className="flex items-center justify-between w-full text-left font-medium text-gray-700 mb-2"
        >
          <span>Price Range</span>
          {expanded.price ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expanded.price && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
              <span className="text-gray-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  handleFilterChange('minPrice', '0');
                  handleFilterChange('maxPrice', '20');
                }}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              >
                Under $20
              </button>
              <button
                onClick={() => {
                  handleFilterChange('minPrice', '20');
                  handleFilterChange('maxPrice', '50');
                }}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              >
                $20 - $50
              </button>
              <button
                onClick={() => {
                  handleFilterChange('minPrice', '50');
                  handleFilterChange('maxPrice', '100');
                }}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              >
                $50 - $100
              </button>
              <button
                onClick={() => {
                  handleFilterChange('minPrice', '100');
                  handleFilterChange('maxPrice', '');
                }}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              >
                $100+
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Author Filter */}
      <div className="mb-4">
        <button
          onClick={() => setExpanded({ ...expanded, author: !expanded.author })}
          className="flex items-center justify-between w-full text-left font-medium text-gray-700 mb-2"
        >
          <span>Author</span>
          {expanded.author ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expanded.author && (
          <input
            type="text"
            placeholder="Search author..."
            value={filters.author}
            onChange={(e) => handleFilterChange('author', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
          />
        )}
      </div>

      {/* Apply Button */}
      <button
        onClick={() => {
          const params = new URLSearchParams();
          Object.entries(filters).forEach(([key, value]) => {
            if (value) params.set(key, value);
          });
          setSearchParams(params);
        }}
        className="w-full btn btn-primary py-2"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default FilterPanel;

