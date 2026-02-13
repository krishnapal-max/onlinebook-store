import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAdminStats } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import { FiBook, FiUsers, FiStar, FiPlus, FiHome, FiPackage, FiLogOut, FiAlertTriangle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalBooks: 0, totalUsers: 0, totalReviews: 0, lowStockBooks: [], recentBooks: [] });
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Slider images array
  const sliderImages = [
    {
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=400&fit=crop',
      title: 'Welcome to BookStore Admin',
      subtitle: 'Manage your bookstore efficiently'
    },
    {
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&h=400&fit=crop',
      title: 'Add New Books',
      subtitle: 'Expand your collection with new titles'
    },
    {
      image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=1200&h=400&fit=crop',
      title: 'Track Your Inventory',
      subtitle: 'Monitor stock levels in real-time'
    }
  ];

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [sliderImages.length]);

  // Fetch stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getAdminStats();
        setStats(response.data.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen bg-gray-100"><div className="spinner"></div></div>;
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Fixed Sidebar */}
      <aside className="w-64 flex-shrink-0">
        <div className="sticky top-0 h-[calc(100vh-5rem)] bg-gray-900 flex flex-col">
          <div className="p-6">
            <Link to="/admin/dashboard" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary-600 font-bold text-xl">B</span>
              </div>
              <span className="text-xl font-bold text-white">Admin</span>
            </Link>
          </div>
          <nav className="flex-1 mt-6">
            <Link to="/admin/dashboard" className="flex items-center px-6 py-3 bg-primary-700 text-white">
              <FiHome className="w-5 h-5 mr-3" />Dashboard
            </Link>
            <Link to="/admin/manage-books" className="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white">
              <FiBook className="w-5 h-5 mr-3" />Manage Books
            </Link>
            <Link to="/admin/add-book" className="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white">
              <FiPlus className="w-5 h-5 mr-3" />Add New Book
            </Link>
          </nav>
          <div className="p-6 border-t border-gray-800">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="font-medium text-white">{user?.name?.charAt(0)}</span>
              </div>
              <div>
                <p className="font-medium text-white">{user?.name}</p>
                <p className="text-xs text-gray-400">Administrator</p>
              </div>
            </div>
            <button onClick={handleLogout} className="flex items-center w-full text-gray-300 hover:text-white">
              <FiLogOut className="w-5 h-5 mr-3" />Logout
            </button>
          </div>
        </div>
      </aside>
      
      <main className="flex-1 p-8">
        {/* Image Slider */}
        <div className="relative mb-8 rounded-xl overflow-hidden shadow-lg">
          <div 
            className="relative h-64 bg-cover bg-center transition-all duration-500"
            style={{ backgroundImage: `url(${sliderImages[currentSlide].image})` }}
          >
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-4xl font-bold mb-2">{sliderImages[currentSlide].title}</h2>
                <p className="text-xl">{sliderImages[currentSlide].subtitle}</p>
              </div>
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
          >
            <FiChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
          >
            <FiChevronRight className="w-6 h-6 text-gray-800" />
          </button>

          {/* Dots Navigation */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {sliderImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.name}!</p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Books</p>
                <p className="text-3xl font-bold text-gray-800">{stats.totalBooks}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <FiBook className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Users</p>
                <p className="text-3xl font-bold text-gray-800">{stats.totalUsers}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <FiUsers className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Reviews</p>
                <p className="text-3xl font-bold text-gray-800">{stats.totalReviews}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <FiStar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Low Stock</p>
                <p className="text-3xl font-bold text-gray-800">{stats.lowStockBooks?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <FiAlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Link to="/admin/add-book" className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Add New Book</h3>
                <p className="text-primary-100">Expand your catalog with new titles</p>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <FiPlus className="w-8 h-8" />
              </div>
            </div>
          </Link>
          <Link to="/admin/manage-books" className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-6 text-white hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Manage Books</h3>
                <p className="text-purple-100">Edit or remove existing books</p>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <FiPackage className="w-8 h-8" />
              </div>
            </div>
          </Link>
        </div>
        
        {/* Recent Books & Low Stock */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-800">Recent Books</h3>
            </div>
            <div className="divide-y">
              {stats.recentBooks?.length > 0 ? stats.recentBooks.map((book) => (
                <div key={book._id} className="px-6 py-4 flex items-center space-x-4">
                  <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 truncate">{book.title}</p>
                    <p className="text-sm text-gray-500">{book.author}</p>
                  </div>
                  <span className="text-primary-600 font-medium">${book.price}</span>
                </div>
              )) : (
                <div className="px-6 py-8 text-center text-gray-500">No books yet</div>
              )}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-800">Low Stock Alert</h3>
            </div>
            <div className="divide-y">
              {stats.lowStockBooks?.length > 0 ? stats.lowStockBooks.map((book) => (
                <div key={book._id} className="px-6 py-4 flex items-center space-x-4">
                  <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 truncate">{book.title}</p>
                    <p className="text-sm text-gray-500">Stock: {book.stock}</p>
                  </div>
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">Low Stock</span>
                </div>
              )) : (
                <div className="px-6 py-8 text-center text-gray-500">No low stock items</div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;

