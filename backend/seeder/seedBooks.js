const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Book = require('../models/Book');
const User = require('../models/User');
const Review = require('../models/Review');

// MongoDB connection
const MONGODB_URI = 'mongodb+srv://krishnapanel1210_db_user:gWeDu4qDA0Pg0p7g@cluster0.klxl3ff.mongodb.net/bookstore?retryWrites=true&w=majority';

// Sample book data generator
const categories = [
  'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery',
  'Thriller', 'Romance', 'Horror', 'Biography', 'Autobiography',
  'History', 'Self-Help', 'Business', 'Technology', 'Programming',
  'Art', 'Music', 'Sports', 'Travel', 'Cooking', 'Health',
  'Science', 'Philosophy', 'Religion', 'Politics', 'Education',
  'Children', 'Young Adult', 'Comics', 'Poetry'
];

const authors = [
  'J.K. Rowling', 'Stephen King', 'James Patterson', 'Dan Brown',
  'Agatha Christie', 'George R.R. Martin', 'Neil Gaiman', 'Stephen Hawking',
  'Walter Isaacson', 'Malcolm Gladwell', 'Bill Gates', 'Elon Musk',
  'Warren Buffett', 'Tim Ferriss', 'Cal Newport', 'Robert Kiyosaki',
  'Dale Carnegie', 'Napoleon Hill', 'Wayne Dyer', 'Eckhart Tolle',
  'Brené Brown', 'Simon Sinek', 'Gary Vaynerchuk', 'Grant Cardone',
  'Tony Robbins', 'Mel Robbins', 'James Clear', 'David Goggins',
  'Jordan Peterson', 'Mark Manson', 'Ryan Holiday', 'Stoic Philosophy',
  'Yuval Noah Harari', 'Sapiens', 'Yuval Noah Harari', 'Daniel Kahneman',
  'Thinking, Fast and Slow', 'Richard Dawkins', 'The Selfish Gene',
  'Carl Sagan', 'Cosmos', 'Neil deGrasse Tyson', 'Astrophysics',
  'Stephen King', 'H.P. Lovecraft', 'Edgar Allan Poe', 'Arthur Conan Doyle',
  'Sherlock Holmes', 'Agatha Christie', 'Miss Marple', 'Poirot',
  'George Orwell', '1984', 'Animal Farm', 'Aldous Huxley', 'Brave New World',
  'Ray Bradbury', 'Fahrenheit 451', 'Margaret Atwood', 'The Handmaid\'s Tale',
  'Philip K. Dick', 'Do Androids Dream of Electric Sheep?', 'Blade Runner',
  'Orson Scott Card', 'Ender\'s Game', 'Dune', 'Frank Herbert',
  'Isaac Asimov', 'Foundation', 'Robot', 'I, Robot', 'Arthur C. Clarke',
  '2001: A Space Odyssey', 'Childhood\'s End', 'Rendezvous with Rama',
  'Douglas Adams', 'The Hitchhiker\'s Guide to the Galaxy', 'Douglas Adams',
  'Terry Pratchett', 'Discworld', 'The Colour of Magic', 'Good Omens',
  'Neil Gaiman', 'American Gods', 'Neverwhere', 'The Sandman',
  'J.R.R. Tolkien', 'The Hobbit', 'The Lord of the Rings', 'The Silmarillion',
  'C.S. Lewis', 'The Chronicles of Narnia', 'The Lion, the Witch and the Wardrobe',
  'Roald Dahl', 'Charlie and the Chocolate Factory', 'Matilda', 'The BFG',
  'Dr. Seuss', 'The Cat in the Hat', 'Green Eggs and Ham', 'One Fish Two Fish',
  'Enid Blyton', 'The Famous Five', 'The Secret Seven', 'Noddy',
  'R.L. Stine', 'Goosebumps', 'Fear Street', 'Haunting Hours',
  'Lois Lowry', 'The Giver', 'Number the Stars', 'The Will to Fly',
  'Suzanne Collins', 'The Hunger Games', 'Catching Fire', 'Mockingjay',
  'Veronica Roth', 'Divergent', 'Insurgent', 'Allegiant',
  'John Green', 'The Fault in Our Stars', 'Looking for Alaska', 'Paper Towns',
  'Rainbow Rowell', 'Eleanor & Park', 'Fangirl', 'Carry On',
  'Stephenie Meyer', 'Twilight', 'New Moon', 'Eclipse', 'Breaking Dawn',
  'Cassandra Clare', 'The Mortal Instruments', 'City of Bones', 'Clockwork Angel',
  'Rick Riordan', 'Percy Jackson', 'The Lightning Thief', 'The Sea of Monsters',
  'Heroes of Olympus', 'The Lost Hero', 'The Son of Neptune', 'The Mark of Athena',
  'Harry Potter', 'J.K. Rowling', 'Sorcerer\'s Stone', 'Chamber of Secrets',
  'Prisoner of Azkaban', 'Goblet of Fire', 'Order of the Phoenix',
  'Half-Blood Prince', 'Deathly Hallows', 'Fantastic Beasts'
];

const generateBookData = () => {
  const titles = [
    'The Complete Guide to Modern Web Development', 'Mastering React and Node.js',
    'JavaScript: The Definitive Guide', 'Clean Code: A Handbook of Agile Software Craftsmanship',
    'The Pragmatic Programmer', 'Design Patterns: Elements of Reusable Object-Oriented Software',
    'Introduction to Algorithms', 'Structure and Interpretation of Computer Programs',
    'Code Complete', 'Refactoring: Improving the Design of Existing Code',
    'The Myth of Sisyphus', 'Thus Spoke Zarathustra', 'Beyond Good and Evil',
    'Meditations', 'The Art of War', 'The Prince', 'The Communist Manifesto',
    'The Wealth of Nations', 'Das Kapital', 'The Origin of Species',
    'A Brief History of Time', 'The Grand Design', 'The Universe in a Nutshell',
    'The Blind Watchmaker', 'The Selfish Gene', 'The God Delusion',
    'The Magic of Thinking Big', 'Think and Grow Rich', 'How to Win Friends and Influence People',
    'The 7 Habits of Highly Effective People', 'Atomic Habits', 'The Power of Now',
    'The Four Agreements', 'Man\'s Search for Meaning', 'The Road Less Traveled',
    'Emotional Intelligence', 'The Psychology of Money', 'Rich Dad Poor Dad',
    'The Intelligent Investor', 'Security Analysis', 'The Little Book of Common Sense Investing',
    'Zero to One', 'Good to Great', 'Built to Last', 'Creative Confidence',
    'The Lean Startup', 'Running Lean', 'The Startup Owner\'s Manual', 'Venture Deals',
    'The Hard Thing About Hard Things', 'The Founder\'s Dilemma', 'The E-Myth Revisited',
    'The Art of the Start', 'Purple Cow', 'Contagious', 'The Tipping Point',
    'Blink', 'Outliers', 'The tipping point', 'David and Goliath', 'Originals',
    'Quiet: The Power of Introverts', 'Drive', 'The Talent Code', 'The Genius in All of Us',
    'Bounce', 'The Sports Gene', 'Peak', 'Grit', 'Mindset', 'Choke',
    'The Lost Symbol', 'Angels & Demons', 'The Da Vinci Code', 'Inferno',
    'Origin', 'Digital Fortress', 'Deception Point', 'The Andromeda Strain',
    'Jurassic Park', 'The Lost World', 'Sphere', 'Congo', 'Timeline',
    'The Andromeda Evolution', 'The Silence of the Lambs', 'Red Dragon',
    'Hannibal', 'Hannibal Rising', 'Black Echo', 'The Poet', 'The Maltese Falcon',
    'The Big Sleep', 'Farewell, My Lovely', 'The Long Goodbye', 'The Girl with the Dragon Tattoo',
    'The Girl Who Played with Fire', 'The Girl Who Kicked the Hornets\' Nest',
    'Gone Girl', 'The Girl on the Train', 'The Silent Patient', 'The Woman in the Window',
    'The Woman in the Woods', 'The Dry', 'The Night Fire', 'The Lincoln Lawyer',
    'The Verdict', 'The Partners', 'The Racketeer', 'The Associate',
    'The President\'s Daughter', 'The President\'s Wife', 'The First Family',
    'The Last Man', 'The Stand', 'The Dead Zone', 'It', 'Pet Sematary',
    'The Shining', 'Carrie', 'Misery', 'The Dark Tower', 'The Eyes of the Dragon',
    'The Talisman', 'The Fellowship of the Ring', 'The Two Towers', 'The Return of the King',
    'The Hobbit', 'The Silmarillion', 'Unfinished Tales', 'The Children of Húrin',
    'The Almagest', 'The Republic', 'The Laws', 'Phaedo', 'Symposium',
    'The Apology', 'The Meno', 'The Theaetetus', 'The Sophist', 'The Statesman'
  ];

  const descriptions = [
    'A comprehensive guide covering all aspects of modern software development practices and methodologies.',
    'Learn how to build scalable, maintainable, and performant applications using industry best practices.',
    'An in-depth exploration of fundamental concepts and advanced techniques in software engineering.',
    'Master the art of writing clean, efficient, and elegant code that stands the test of time.',
    'Discover proven strategies and practical wisdom for becoming a better programmer.',
    'Essential patterns and practices that every developer should know and master.',
    'A definitive resource for understanding core algorithms and data structures.',
    'Deep dive into the principles that make great software systems possible.',
    'Best practices for software construction from requirements to deployment.',
    'Learn how to refactor code safely and effectively without introducing bugs.',
    'A philosophical exploration of existence, meaning, and the human condition.',
    'Profound insights into personal growth, spirituality, and self-discovery.',
    'Challenge conventional wisdom and discover new perspectives on life and morality.',
    'Timeless wisdom from ancient philosophy that remains relevant today.',
    'Strategic thinking and tactical wisdom from one of history\'s greatest military minds.',
    'Essential reading for anyone interested in power, leadership, and governance.',
    'Foundational text that shaped modern political and economic thought.',
    'A landmark work that transformed our understanding of economics and society.',
    'Revolutionary ideas about evolution, natural selection, and the origin of species.',
    'Explores the deepest mysteries of the universe in an accessible way.',
    'Groundbreaking insights into the nature of space, time, and reality.',
    'A journey through the cosmos that expands our understanding of existence.',
    'Fascinating exploration of evolution and the development of complexity.',
    'A new perspective on evolution that explains the emergence of altruism and culture.',
    'Thought-provoking examination of religion, science, and belief.',
    'Proven techniques for achieving success and overcoming limitations.',
    'Timeless principles for achieving wealth, success, and fulfillment.',
    'Essential skills for building relationships and influencing others.',
    'Powerful habits and practices for becoming highly effective in all areas of life.',
    'Small habits that can transform your life and lead to extraordinary results.',
    'Practical wisdom for achieving inner peace and personal growth.',
    'Simple but powerful principles for personal freedom and happiness.',
    'Finding meaning and purpose even in the most challenging circumstances.',
    'A journey through the challenges of life, love, and spiritual growth.',
    'Understanding and developing emotional intelligence for better relationships.',
    'Lessons on wealth, greed, and happiness from one of the most thoughtful people.',
    'Essential financial wisdom that challenges conventional thinking about money.',
    'Time-tested strategies for successful investing from the legendary investor.',
    'Blueprints for building great companies that last for generations.',
    'Insights from the world\'s most innovative entrepreneurs and leaders.',
    'How good companies become great and stay that way.',
    'Timeless principles for building enduring businesses and institutions.',
    'Unlocking creativity and confidence in yourself and others.',
    'A scientific approach to creating successful new businesses.',
    'Practical advice for startups and entrepreneurs.',
    'The comprehensive guide to building successful startups.',
    'What smart entrepreneurs need to know about venture capital deals.',
    'Real-world advice for navigating the challenges of building a business.',
    'The unique challenges faced by founders and how to overcome them.',
    'Why most small businesses don\'t work and what to do about it.',
    'Essential techniques for launching successful ventures.',
    'How to stand out in a world where everything is ordinary.',
    'The science behind why things become popular and spread.',
    'The story of how trends emerge and reach critical mass.',
    'The power of thinking without thinking and snap judgments.',
    'What makes people successful and how anyone can achieve greatness.',
    'Fascinating stories of people who achieved extraordinary success.',
    'How outsiders overcome disadvantages to achieve great things.',
    'How nonconformists change the world and lead movements.',
    'The power of introverts in a world that can\'t stop talking.',
    'What really motivates us and how to achieve lasting motivation.',
    'The science of skill acquisition and reaching peak performance.',
    'New discoveries about talent, practice, and achievement.',
    'How athletes, musicians, and experts reach the top of their game.',
    'The power of passion and perseverance in achieving goals.',
    'The key to success in school, work, and life.',
    'The science of performing under pressure.',
    'A mystery that takes readers on a thrilling journey through history and symbolism.',
    'Fast-paced thrillers involving the Vatican, art, and ancient secrets.',
    'Dan Brown\'s most famous novels exploring art, religion, and conspiracy.',
    'A deadly game of cat and mouse through the world of cryptography.',
    'A journey into the origins of humanity and human potential.',
    'Government secrets, technology, and global intrigue.',
    'Science fiction classics that explore the boundaries of human experience.',
    'Jurassic Park and other dinosaur-related adventures.',
    'Thrillers that combine science, suspense, and speculation.',
    'The continuing story of the most deadly serial killer in fiction.',
    'Detective novels featuring memorable characters and intricate plots.',
    'The classic detective stories that defined the genre.',
    'Gripping crime fiction from around the world.',
    'International thrillers keeping readers on the edge of their seats.',
    'Contemporary mysteries and psychological suspense novels.',
    'Legal thrillers featuring brilliant attorneys and courtroom drama.',
    'The epic battle between good and evil across worlds and dimensions.',
    'Classic fantasy adventures that have captured readers\' imaginations.',
    'Middle-earth stories that defined modern fantasy literature.',
    'Ancient philosophy and its relevance to modern life.',
    'Exploring the foundations of Western philosophy and thought.'
  ];

  return {
    title: titles[Math.floor(Math.random() * titles.length)],
    author: authors[Math.floor(Math.random() * authors.length)],
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    category: categories[Math.floor(Math.random() * categories.length)],
    price: Math.floor(Math.random() * 100) + 5,
    stock: Math.floor(Math.random() * 200) + 10,
    coverImage: `https://picsum.photos/seed/${Math.random()}/300/450`,
    rating: (Math.random() * 2 + 3).toFixed(1),
    numReviews: Math.floor(Math.random() * 500) + 10
  };
};

const seedBooks = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB Connected...');

    // Clear existing data
    await Book.deleteMany();
    await User.deleteMany();
    await Review.deleteMany();
    console.log('Cleared existing data...');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@bookstore.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Admin user created...');

    // Create test customer
    const customer = await User.create({
      name: 'Test Customer',
      email: 'customer@bookstore.com',
      password: await bcrypt.hash('customer123', 10),
      role: 'customer'
    });
    console.log('Test customer created...');

    // Generate 500+ books
    const booksData = [];
    for (let i = 0; i < 550; i++) {
      const bookData = generateBookData();
      // Add some variation to make books unique
      if (i < titles.length) {
        booksData.push({
          ...bookData,
          title: `${bookData.title} - Edition ${i + 1}`
        });
      } else {
        booksData.push(bookData);
      }
    }

    // Insert books
    const books = await Book.insertMany(booksData);
    console.log(`Inserted ${books.length} books...`);

    // Add some reviews for featured books
    const reviews = [];
    for (let i = 0; i < 100; i++) {
      const randomBook = books[Math.floor(Math.random() * books.length)];
      reviews.push({
        book: randomBook._id,
        user: customer._id,
        userName: customer.name,
        rating: Math.floor(Math.random() * 3) + 3,
        comment: 'This is a great book! Highly recommended for anyone interested in the subject.'
      });
    }

    const insertedReviews = await Review.insertMany(reviews);
    console.log(`Added ${insertedReviews.length} reviews...`);

    // Update books with review references
    for (const review of insertedReviews) {
      await Book.findByIdAndUpdate(review.book, {
        $push: { reviews: review._id }
      });
    }

    console.log('Database seeding completed successfully!');
    console.log(`\nAdmin Login:`);
    console.log(`Email: admin@bookstore.com`);
    console.log(`Password: admin123`);
    console.log(`\nCustomer Login:`);
    console.log(`Email: customer@bookstore.com`);
    console.log(`Password: customer123`);

    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Add titles array for seeding
const titles = [
  'The Complete Guide to Modern Web Development', 'Mastering React and Node.js',
  'JavaScript: The Definitive Guide', 'Clean Code: A Handbook of Agile Software Craftsmanship',
  'The Pragmatic Programmer', 'Design Patterns: Elements of Reusable Object-Oriented Software',
  'Introduction to Algorithms', 'Structure and Interpretation of Computer Programs',
  'Code Complete', 'Refactoring: Improving the Design of Existing Code',
  'The Myth of Sisyphus', 'Thus Spoke Zarathustra', 'Beyond Good and Evil',
  'Meditations', 'The Art of War', 'The Prince', 'The Communist Manifesto',
  'The Wealth of Nations', 'Das Kapital', 'The Origin of Species',
  'A Brief History of Time', 'The Grand Design', 'The Universe in a Nutshell',
  'The Blind Watchmaker', 'The Selfish Gene', 'The God Delusion',
  'The Magic of Thinking Big', 'Think and Grow Rich', 'How to Win Friends and Influence People',
  'The 7 Habits of Highly Effective People', 'Atomic Habits', 'The Power of Now',
  'The Four Agreements', 'Man\'s Search for Meaning', 'The Road Less Traveled',
  'Emotional Intelligence', 'The Psychology of Money', 'Rich Dad Poor Dad',
  'The Intelligent Investor', 'Security Analysis', 'The Little Book of Common Sense Investing',
  'Zero to One', 'Good to Great', 'Built to Last', 'Creative Confidence',
  'The Lean Startup', 'Running Lean', 'The Startup Owner\'s Manual', 'Venture Deals',
  'The Hard Thing About Hard Things', 'The Founder\'s Dilemma', 'The E-Myth Revisited',
  'The Art of the Start', 'Purple Cow', 'Contagious', 'The Tipping Point',
  'Blink', 'Outliers', 'David and Goliath', 'Originals',
  'Quiet: The Power of Introverts', 'Drive', 'The Talent Code', 'The Genius in All of Us',
  'Bounce', 'The Sports Gene', 'Peak', 'Grit', 'Mindset', 'Choke',
  'The Lost Symbol', 'Angels & Demons', 'The Da Vinci Code', 'Inferno',
  'Origin', 'Digital Fortress', 'Deception Point', 'The Andromeda Strain',
  'Jurassic Park', 'The Lost World', 'Sphere', 'Congo', 'Timeline',
  'The Andromeda Evolution', 'The Silence of the Lambs', 'Red Dragon',
  'Hannibal', 'Hannibal Rising', 'The Maltese Falcon',
  'The Big Sleep', 'Farewell, My Lovely', 'The Long Goodbye', 'The Girl with the Dragon Tattoo',
  'The Girl Who Played with Fire', 'The Girl Who Kicked the Hornets\' Nest',
  'Gone Girl', 'The Girl on the Train', 'The Silent Patient', 'The Woman in the Window',
  'The Dry', 'The Night Fire', 'The Lincoln Lawyer',
  'The Stand', 'The Dead Zone', 'It', 'Pet Sematary',
  'The Shining', 'Carrie', 'Misery', 'The Dark Tower',
  'The Fellowship of the Ring', 'The Two Towers', 'The Return of the King',
  'The Hobbit', 'The Silmarillion', 'Unfinished Tales', 'The Children of Húrin',
  'The Republic', 'The Laws', 'Phaedo', 'Symposium',
  'The Apology', 'The Meno', 'The Theaetetus', 'The Sophist', 'The Statesman',
  'The Republic of Plato', 'The Symposium', 'The Apology of Socrates',
  'The Art of Rhetoric', 'Nicomachean Ethics', 'Politics Aristotle',
  'Metaphysics', 'Physics', 'De Anima', 'Poetics',
  'Meditations on First Philosophy', 'Discourse on the Method', 'Ethics',
  'Leviathan', 'The Second Treatise of Government', 'Two Treatises of Government',
  'The Social Contract', 'Emile', 'Discourse on the Origin of Inequality',
  'The Spirit of Laws', 'Considerations on the Causes of the Greatness of the Romans',
  'The Federalist Papers', 'The Anti-Federalist Papers', 'Common Sense',
  'Rights of Man', 'The Age of Reason', 'The Crisis', 'The Prince',
  'The Discourses', 'The Art of War', 'The Book of Five Rings',
  'Meditations', 'The Enchiridion', 'Discourses', 'The Apology'
];

seedBooks();

