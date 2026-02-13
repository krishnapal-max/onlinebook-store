import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBook, createReview } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FiStar, FiShoppingCart, FiHeart, FiShare2, FiChevronLeft, FiChevronRight, FiUser } from 'react-icons/fi';

const BookDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await getBook(id);
        setBook(data.data);
        setSelectedImage(0);
      } catch (error) {
        console.error('Error fetching book:', error);
        toast.error('Failed to load book details');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to submit a review');
      return;
    }

    setSubmitting(true);
    try {
      await createReview({
        bookId: book._id,
        rating: reviewData.rating,
        comment: reviewData.comment
      });
      toast.success('Review submitted successfully!');
      setReviewData({ rating: 5, comment: '' });
      // Refresh book data
      const { data } = await getBook(id);
      setBook(data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating, interactive = false, onChange = null) => {
    return [...Array(5)].map((_, i) => (
      <FiStar
        key={i}
        className={`w-5 h-5 ${interactive ? 'cursor-pointer' : ''} ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
        onClick={interactive ? () => onChange?.(i + 1) : undefined}
      />
    ));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Book not found</h2>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <ol className="flex items-center space-x-2">
          <li>
            <Link to="/" className="text-gray-500 hover:text-primary-600">Home</Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <Link to={`/?category=${book.category}`} className="text-gray-500 hover:text-primary-600">
              {book.category}
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-800 truncate max-w-xs">{book.title}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Book Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-[3/4] bg-gray-200 rounded-xl overflow-hidden">
            <img
              src={book.coverImage}
              alt={book.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x533?text=No+Image';
              }}
            />
          </div>
        </div>

        {/* Right Column - Book Info */}
        <div>
          {/* Category */}
          <span className="category-tag text-sm">{book.category}</span>

          {/* Title */}
          <h1 className="mt-3 text-3xl font-bold text-gray-800">{book.title}</h1>

          {/* Author */}
          <p className="mt-2 text-lg text-gray-600">
            by <span className="text-primary-600">{book.author}</span>
          </p>

          {/* Rating */}
          <div className="mt-4 flex items-center space-x-3">
            <div className="flex items-center">
              {renderStars(Math.round(book.rating))}
            </div>
            <span className="text-lg font-medium">{book.rating}</span>
            <span className="text-gray-500">({book.numReviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="mt-6">
            <span className="text-4xl font-bold text-primary-600">${book.price.toFixed(2)}</span>
          </div>

          {/* Stock Status */}
          <div className="mt-4">
            {book.stock > 0 ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                In Stock ({book.stock} available)
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                Out of Stock
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="mt-6 flex items-center space-x-4">
            <button
              className={`flex-1 btn ${book.stock > 0 ? 'btn-primary' : 'btn-secondary'} py-3`}
              disabled={book.stock === 0}
            >
              <FiShoppingCart className="inline mr-2" />
              {book.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              <FiHeart className="w-6 h-6 text-gray-600" />
            </button>
            <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              <FiShare2 className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Description */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Description</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {book.description}
            </p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h2>

        {/* Review Form */}
        {user ? (
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
            <form onSubmit={handleSubmitReview}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <div className="flex items-center space-x-2">
                  {renderStars(reviewData.rating, true, (rating) => setReviewData({ ...reviewData, rating }))}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                <textarea
                  value={reviewData.comment}
                  onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                  placeholder="Share your thoughts about this book..."
                  className="input h-32 resize-none"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-xl p-6 mb-8 text-center">
            <p className="text-gray-600">
              Please <Link to="/login" className="text-primary-600 font-medium hover:underline">login</Link> to write a review
            </p>
          </div>
        )}

        {/* Reviews List */}
        <div className="space-y-6">
          {book.reviews && book.reviews.length > 0 ? (
            book.reviews.map((review) => (
              <div key={review._id} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <FiUser className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{review.userName}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-4 text-gray-600">{review.comment}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <p className="text-gray-500">No reviews yet. Be the first to review this book!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

