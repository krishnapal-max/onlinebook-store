# Online Book Store - Project Plan

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB (using provided URL)
- **Authentication**: JWT tokens

## Project Structure
```
onlinebook/
├── backend/
│   ├── config/
│   │   └── db.js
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
│   │   └── auth.js
│   ├── seeder/
│   │   └── seedBooks.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── BookCard.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── FilterPanel.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── BookDetails.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Wishlist.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── admin/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── AdminLogin.jsx
│   │   │   │   ├── AddBook.jsx
│   │   │   │   ├── EditBook.jsx
│   │   │   │   └── ManageBooks.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## Features to Implement

### Backend
1. MongoDB connection with provided URL
2. User model (admin and customer roles)
3. Book model with all required fields
4. Review model with ratings
5. Authentication with JWT
6. CRUD operations for books
7. Review management
8. Seeder script for 500+ books

### Frontend - Customer Panel
1. Homepage with book grid
2. Search functionality (name, author, category)
3. Filter options (price, category, author)
4. Book details page with reviews
5. Star rating system
6. Write reviews
7. Add to cart
8. Wishlist
9. User registration/login

### Frontend - Admin Panel
1. Secure admin login
2. Dashboard with statistics
3. Add new book form
4. Edit existing books
5. Delete books
6. Manage reviews

## Implementation Steps
1. Set up project structure
2. Create backend with MongoDB connection
3. Create models and routes
4. Seed 500+ books
5. Build React frontend
6. Implement all pages and components
7. Connect frontend to backend
8. Test and verify

## MongoDB URL
mongodb+srv://krishnapanel1210_db_user:gWeDu4qDA0Pg0p7g@cluster0.klxl3ff.mongodb.net/?appName=Cluster0

## Database Name
bookstore

