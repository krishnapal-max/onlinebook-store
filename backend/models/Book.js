const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a book title'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Please add an author name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a book description']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: [
      'Fiction',
      'Non-Fiction',
      'Science Fiction',
      'Fantasy',
      'Mystery',
      'Thriller',
      'Romance',
      'Horror',
      'Biography',
      'Autobiography',
      'History',
      'Self-Help',
      'Business',
      'Technology',
      'Programming',
      'Art',
      'Music',
      'Sports',
      'Travel',
      'Cooking',
      'Health',
      'Science',
      'Philosophy',
      'Religion',
      'Politics',
      'Education',
      'Children',
      'Young Adult',
      'Comics',
      'Poetry',
      'Other'
    ]
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: 0
  },
  coverImage: {
    type: String,
    default: 'https://via.placeholder.com/300x450?text=No+Image'
  },
  stock: {
    type: Number,
    required: [true, 'Please add stock quantity'],
    min: 0,
    default: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  reviews: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Review'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create text index for search
bookSchema.index({ title: 'text', author: 'text', category: 'text' });

module.exports = mongoose.model('Book', bookSchema);

