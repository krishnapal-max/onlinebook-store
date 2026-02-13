# 📚 Online Book Store

A modern, responsive Online Book Store Website with two separate panels: Admin Panel and Customer Panel.

## 🌟 Features

### Customer Panel
- 🏠 Homepage with book grid
- 🔍 Advanced search (title, author, category)
- 📊 Filter options (price range, category, author)
- 📖 Book details page with reviews
- ⭐ Star rating system
- ✍️ Write reviews
- 🛒 Add to cart
- ❤️ Wishlist
- 👤 User registration/login

### Admin Panel
- 🔐 Secure admin login
- 📊 Dashboard with statistics (total books, users, reviews)
- 📚 Add new books with cover images
- ✏️ Edit and delete books
- 👀 Low stock alerts
- 📈 Recent books overview

## 🛠 Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB (using your provided URL)
- **Authentication**: JWT tokens

## 📁 Project Structure

```
onlinebook/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── bookController.js
│   │   └── reviewController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Book.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookRoutes.js
│   │   └── reviewRoutes.js
│   ├── middleware/
│   │   └── auth.js           # JWT authentication
│   ├── seeder/
│   │   └── seedBooks.js      # Database seeder (500+ books)
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js        # Axios configuration
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── BookCard.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── FilterPanel.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── BookDetails.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Wishlist.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLogin.jsx
│   │   │       ├── Dashboard.jsx
│   │   │       ├── AddBook.jsx
│   │   │       ├── EditBook.jsx
│   │   │       └── ManageBooks.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Clone the repository**
   ```bash
   cd /home/krishna/Downloads/onlinebook
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

The MongoDB URL is already configured in the backend:
```
mongodb+srv://krishnapanel1210_db_user:gWeDu4qDA0Pg0p7g@cluster0.klxl3ff.mongodb.net/bookstore?retryWrites=true&w=majority
```

### Running the Application

1. **Start MongoDB (Atlas)** - Already connected via the URL

2. **Start the Backend**
   ```bash
   cd backend
   npm start
   ```
   Backend will run on http://localhost:5000

3. **Start the Frontend**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on http://localhost:3000

### Database Seeding

To seed the database with 500+ sample books:
```bash
cd backend
npm run seed
```

## 👥 Demo Credentials

### Admin Account
- **Email**: admin@bookstore.com
- **Password**: admin123

### Customer Account
- **Email**: customer@bookstore.com
- **Password**: customer123

## 📱 Pages

### Customer Pages
| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Book listing with search & filters |
| Book Details | `/book/:id` | Individual book page with reviews |
| Login | `/login` | Customer login |
| Register | `/register` | Customer registration |
| Cart | `/cart` | Shopping cart |
| Wishlist | `/wishlist` | Saved books |
| Profile | `/profile` | User profile |

### Admin Pages
| Page | URL | Description |
|------|-----|-------------|
| Admin Login | `/admin/login` | Admin authentication |
| Dashboard | `/admin/dashboard` | Statistics overview |
| Manage Books | `/admin/manage-books` | View all books |
| Add Book | `/admin/add-book` | Add new book |
| Edit Book | `/admin/edit-book/:id` | Edit existing book |

## 🎨 Design Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Clean, modern UI with Tailwind CSS
- ✅ Fast loading with Vite
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling
- ✅ Protected routes

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Protected admin routes
- Role-based access control

## 📦 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Books
- `GET /api/books` - Get all books (with pagination & filters)
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create book (admin)
- `PUT /api/books/:id` - Update book (admin)
- `DELETE /api/books/:id` - Delete book (admin)
- `GET /api/books/categories` - Get all categories
- `GET /api/books/featured` - Get featured books

### Reviews
- `GET /api/reviews/:bookId` - Get reviews for a book
- `POST /api/reviews` - Create review (authenticated)
- `DELETE /api/reviews/:id` - Delete review

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

