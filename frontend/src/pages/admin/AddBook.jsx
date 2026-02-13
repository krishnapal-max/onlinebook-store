import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createBook } from '../../api/api';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiUpload, FiBook, FiSave } from 'react-icons/fi';

const categories = [
  'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery',
  'Thriller', 'Romance', 'Horror', 'Biography', 'Autobiography',
  'History', 'Self-Help', 'Business', 'Technology', 'Programming',
  'Art', 'Music', 'Sports', 'Travel', 'Cooking', 'Health',
  'Science', 'Philosophy', 'Religion', 'Politics', 'Education',
  'Children', 'Young Adult', 'Comics', 'Poetry', 'Other'
];

const AddBook = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    category: 'Fiction',
    price: '',
    stock: '',
    coverImage: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createBook({
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      });
      toast.success('Book added successfully!');
      navigate('/admin/manage-books');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="p-6">
          <Link to="/admin/dashboard" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-primary-600 font-bold text-xl">B</span>
            </div>
            <span className="text-xl font-bold">Admin</span>
          </Link>
        </div>

        <nav className="mt-6">
          <Link to="/admin/dashboard" className="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
            <FiBook className="w-5 h-5 mr-3" />
            Dashboard
          </Link>
          <Link to="/admin/manage-books" className="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
            <FiBook className="w-5 h-5 mr-3" />
            Manage Books
          </Link>
          <Link to="/admin/add-book" className="flex items-center px-6 py-3 bg-primary-700 text-white">
            <FiBook className="w-5 h-5 mr-3" />
            Add New Book
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate('/admin/manage-books')}
            className="mr-4 p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <FiArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Add New Book</h1>
            <p className="text-gray-600">Fill in the details to add a new book to the catalog</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <form onSubmit={handleSubmit} className="max-w-3xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Title */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Book Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter book title"
                  className="input"
                  required
                />
              </div>

              {/* Author */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Author Name *</label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Enter author name"
                  className="input"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price ($) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="input"
                  required
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stock Quantity *</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  className="input"
                  required
                />
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cover Image URL</label>
                <input
                  type="url"
                  name="coverImage"
                  value={formData.coverImage}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="input"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Book Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter a detailed description of the book..."
                  className="input h-40 resize-none"
                  required
                />
              </div>

              {/* Preview Image */}
              {formData.coverImage && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image Preview</label>
                  <div className="w-48 aspect-[3/4] rounded-lg overflow-hidden border">
                    <img
                      src={formData.coverImage}
                      alt="Cover preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-4">
                  <button
                    type="submit"
                    className="btn btn-primary px-8 py-3"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="spinner w-5 h-5 mr-2"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <FiSave className="inline mr-2" />
                        Save Book
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/admin/manage-books')}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddBook;

