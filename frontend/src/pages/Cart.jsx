import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cart, cartCount, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      toast.error('Quantity cannot be less than 1');
      return;
    }
    updateQuantity(productId, newQuantity);
  };

  const handleRemove = (productId, productTitle) => {
    removeFromCart(productId);
    toast.success(`${productTitle} removed from cart`);
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear all items from your cart?')) {
      clearCart();
      toast.success('Cart cleared!');
    }
  };

  const handleCheckout = () => {
    toast.info('Checkout functionality would be implemented here!');
  };

  const shipping = cart.length > 0 ? 5.99 : 0;
  const total = getCartTotal() + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
          <p className="text-gray-600 mt-1">{cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart</p>
        </div>
        {cart.length > 0 && (
          <button
            onClick={handleClearCart}
            className="text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Looks like you haven't added any books to your cart yet.</p>
          <Link to="/" className="btn btn-primary inline-flex items-center">
            <FiArrowLeft className="mr-2" />
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div 
                key={item._id} 
                className="bg-white rounded-xl p-4 shadow-sm flex gap-4 hover:shadow-md transition-shadow"
              >
                {/* Book Image */}
                <Link to={`/book/${item._id}`} className="flex-shrink-0">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-24 h-32 object-cover rounded-lg hover:opacity-90 transition-opacity"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
                    }}
                  />
                </Link>
                
                {/* Book Details */}
                <div className="flex-1 min-w-0">
                  <Link to={`/book/${item._id}`}>
                    <h3 className="font-semibold text-gray-800 hover:text-primary-600 line-clamp-2">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-500 mt-1">{item.author}</p>
                  <p className="text-lg font-bold text-primary-600 mt-2">${item.price.toFixed(2)}</p>
                  
                  {/* Stock Status */}
                  <p className={`text-xs mt-1 ${item.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {item.stock > 0 ? `${item.stock} in stock` : 'Out of stock'}
                  </p>
                  
                  {/* Quantity Controls */}
                  <div className="flex items-center mt-3 space-x-4">
                    <div className="flex items-center border rounded-lg">
                      <button
                        onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                        className="p-2 hover:bg-gray-100 rounded-l-lg transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <FiMinus className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-2 min-w-[3rem] text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-100 rounded-r-lg transition-colors"
                        disabled={item.quantity >= item.stock}
                      >
                        <FiPlus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemove(item._id, item.title)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                      title="Remove item"
                    >
                      <FiTrash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                {/* Item Total */}
                <div className="flex flex-col items-end justify-center">
                  <p className="text-lg font-bold text-gray-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.quantity} × ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Continue Shopping */}
            <Link 
              to="/" 
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mt-4"
            >
              <FiArrowLeft className="mr-2" />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>
              
              {/* Summary Details */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>
                  <span className="font-medium">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium">${shipping.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-lg font-bold text-primary-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full btn btn-primary py-3 font-medium"
              >
                Proceed to Checkout
              </button>
              
              {/* Secure Payment Note */}
              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  🔒 Secure checkout - Your information is protected
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

