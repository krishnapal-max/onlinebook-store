import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { FiHeart, FiTrash2, FiShoppingCart, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Wishlist = () => {
  const { wishlist, wishlistCount, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleRemove = (productId, productTitle) => {
    removeFromWishlist(productId);
    toast.success(`${productTitle} removed from wishlist`);
  };

  const handleClearWishlist = () => {
    if (window.confirm('Are you sure you want to clear all items from your wishlist?')) {
      clearWishlist();
      toast.success('Wishlist cleared!');
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.title} added to cart!`);
  };

  const handleBuyNow = (product) => {
    addToCart(product, 1);
    toast.success('Redirecting to cart...');
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Wishlist</h1>
          <p className="text-gray-600 mt-1">{wishlistCount} {wishlistCount === 1 ? 'item' : 'items'} in your wishlist</p>
        </div>
        {wishlist.length > 0 && (
          <button
            onClick={handleClearWishlist}
            className="text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-8xl mb-6">💝</div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-8">Save your favorite books here by clicking the heart icon.</p>
          <Link to="/" className="btn btn-primary inline-flex items-center">
            <FiArrowLeft className="mr-2" />
            Discover Books
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div 
              key={item._id} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <Link to={`/book/${item._id}`}>
                <div className="aspect-[3/4] overflow-hidden bg-gray-200">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                    }}
                  />
                </div>
              </Link>
              <div className="p-4">
                <span className="category-tag text-xs">{item.category}</span>
                <Link to={`/book/${item._id}`}>
                  <h3 className="font-semibold text-gray-800 hover:text-primary-600 line-clamp-1 mt-1">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-sm text-gray-500 mt-1">{item.author}</p>
                
                {/* Rating */}
                <div className="flex items-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < Math.round(item.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-xs text-gray-500 ml-1">({item.numReviews || 0})</span>
                </div>
                
                {/* Price */}
                <p className="price-tag font-bold text-lg text-primary-600 mt-2">
                  ${item.price.toFixed(2)}
                </p>
                
                {/* Stock Status */}
                <p className={`text-xs mt-1 ${item.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}
                </p>
                
                {/* Actions */}
                <div className="flex items-center space-x-2 mt-3">
                  <button
                    onClick={() => handleRemove(item._id, item.title)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="Remove from wishlist"
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={item.stock === 0}
                    className="flex-1 btn btn-primary py-2 text-sm flex items-center justify-center"
                  >
                    <FiShoppingCart className="mr-1" />
                    Add to Cart
                  </button>
                </div>
                
                {/* Buy Now Button */}
                {item.stock > 0 && (
                  <button
                    onClick={() => handleBuyNow(item)}
                    className="w-full mt-2 btn btn-secondary py-2 text-sm"
                  >
                    Buy Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Continue Shopping */}
      {wishlist.length > 0 && (
        <Link 
          to="/" 
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mt-8"
        >
          <FiArrowLeft className="mr-2" />
          Continue Shopping
        </Link>
      )}
    </div>
  );
};

export default Wishlist;

