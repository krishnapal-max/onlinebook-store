import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { FiHeart, FiShoppingCart, FiStar, FiCheck } from 'react-icons/fi';
import { toast } from 'react-toastify';

const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const inWishlist = isInWishlist(book._id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (book.stock === 0) {
      toast.error('Sorry, this book is out of stock!');
      return;
    }

    setIsAdding(true);
    
    // Simulate adding delay for UX
    setTimeout(() => {
      addToCart(book, 1);
      setIsAdding(false);
      setIsAdded(true);
      toast.success(`${book.title} added to cart!`);
      
      // Reset after 2 seconds
      setTimeout(() => setIsAdded(false), 2000);
    }, 500);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (book.stock === 0) {
      toast.error('Sorry, this book is out of stock!');
      return;
    }

    addToCart(book, 1);
    toast.success('Redirecting to cart...');
    navigate('/cart');
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    toggleWishlist(book);
    if (!inWishlist) {
      toast.success(`${book.title} added to wishlist!`);
    } else {
      toast.success(`${book.title} removed from wishlist!`);
    }
  };

  return (
    <div className="book-card bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Book Cover */}
      <Link to={`/book/${book._id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-200">
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
            }}
          />
          {/* Stock Badge */}
          {book.stock === 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              Out of Stock
            </div>
          )}
          {book.stock > 0 && book.stock < 10 && (
            <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
              Low Stock
            </div>
          )}
        </div>
      </Link>

      {/* Book Details */}
      <div className="p-4">
        {/* Category */}
        <span className="category-tag text-xs">{book.category}</span>
        
        {/* Title */}
        <Link to={`/book/${book._id}`}>
          <h3 className="mt-2 font-semibold text-gray-800 hover:text-primary-600 line-clamp-2">
            {book.title}
          </h3>
        </Link>
        
        {/* Author */}
        <p className="mt-1 text-sm text-gray-500">{book.author}</p>
        
        {/* Rating */}
        <div className="mt-2 flex items-center space-x-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                className={`w-4 h-4 ${i < Math.round(book.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-500">({book.numReviews})</span>
        </div>
        
        {/* Price and Actions */}
        <div className="mt-3 flex items-center justify-between">
          <div className="price-tag font-bold text-lg text-primary-600">
            ${book.price.toFixed(2)}
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={handleWishlistClick}
              className={`p-2 rounded-lg transition-colors ${
                inWishlist 
                  ? 'text-red-500 bg-red-50' 
                  : 'text-gray-400 hover:text-red-500'
              }`}
              title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <FiHeart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
            </button>
            <button 
              onClick={handleAddToCart}
              disabled={book.stock === 0 || isAdding}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isAdded 
                  ? 'bg-green-500 text-white' 
                  : book.stock > 0 
                    ? 'bg-primary-100 text-primary-600 hover:bg-primary-200' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
              title={isAdded ? 'Added!' : 'Add to Cart'}
            >
              {isAdding ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : isAdded ? (
                <FiCheck className="w-5 h-5" />
              ) : (
                <FiShoppingCart className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
        
        {/* Buy Now Button */}
        {book.stock > 0 && (
          <button
            onClick={handleBuyNow}
            className="mt-3 w-full btn btn-primary py-2 text-sm font-medium"
          >
            Buy Now
          </button>
        )}
      </div>
    </div>
  );
};

export default BookCard;

