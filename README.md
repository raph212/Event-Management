# The Royal Carnival - Luxury Event Management Platform

A premium, full-stack MERN (MongoDB, Express.js, React.js, Node.js) website for a luxury event management company with a stunning black and gold theme, glassmorphism UI, and smooth animations.

## 🌟 Features

### Frontend
- **React.js with Vite** - Fast, modern frontend development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Glassmorphism UI** - Modern, elegant design elements
- **JWT Authentication** - Secure admin login system
- **React Router DOM** - Client-side routing
- **Image Gallery** - With filtering capabilities
- **Booking System** - Complete event booking functionality
- **Contact Forms** - Inquiry and contact management

### Backend
- **Node.js & Express.js** - Robust backend API
- **MongoDB with Mongoose** - Flexible data storage
- **JWT Authentication** - Secure token-based auth
- **RESTful API** - Clean, organized endpoints
- **CRUD Operations** - Full management for all entities
- **Image Upload Support** - Cloudinary integration ready
- **Input Validation** - Secure data handling

### Pages
1. Home - Hero banner, about preview, services, testimonials
2. About Us - Company story and team
3. Services - Complete service listings
4. Weddings - Dedicated wedding planning section
5. Gallery/Portfolio - Filterable image gallery
6. Packages - Pricing and package options
7. Testimonials - Customer reviews
8. Contact - Contact form and information
9. Booking - Event booking system
10. Admin Dashboard - Full management panel
11. Login - Admin authentication

### Services Covered
- Wedding Planning
- Birthday Party Planning
- Corporate Events
- Catering Services
- Photography & Videography
- Drone Coverage
- DJ & Entertainment
- Dance Groups
- Lighting & Special Effects
- Luxury Décor & Styling

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. Clone or download the project
```bash
cd TheRoyalCarnival
```

2. Install Backend Dependencies
```bash
cd backend
npm install
```

3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

4. Environment Setup

Create `.env` file in the backend folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/theroyalcarnival
JWT_SECRET=your_super_secret_jwt_key_here_change_this
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

Create `.env` file in the frontend folder:
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=The Royal Carnival
```

### Running the Application

1. Start MongoDB (if using local MongoDB)
```bash
mongod
```

2. Start Backend Server
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:5000

3. Start Frontend (in a new terminal)
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:5173

## 📁 Project Structure

```
TheRoyalCarnival/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   ├── contactController.js
│   │   ├── galleryController.js
│   │   ├── serviceController.js
│   │   └── testimonialController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Booking.js
│   │   ├── Contact.js
│   │   ├── Gallery.js
│   │   ├── Service.js
│   │   ├── Testimonial.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── galleryRoutes.js
│   │   ├── serviceRoutes.js
│   │   └── testimonialRoutes.js
│   ├── utils/
│   │   └── seedData.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── assets/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── SectionTitle.jsx
│   │   │   │   │   └── Loader.jsx
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── WhatsAppButton.jsx
│   │   │   └── sections/
│   │   │       ├── HeroSection.jsx
│   │   │       ├── AboutPreview.jsx
│   │   │       ├── ServicesCard.jsx
│   │   │       ├── GalleryPreview.jsx
│   │   │       ├── TestimonialSlider.jsx
│   │   │       └── ContactCTA.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useFetch.js
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── ManageBookings.jsx
│   │   │   │   ├── ManageGallery.jsx
│   │   │   │   ├── ManageServices.jsx
│   │   │   │   └── ManageTestimonials.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Booking.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Packages.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   └── Weddings.jsx
│   │   ├── utils/
│   │   │   └── constants.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Admin registration

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get single service
- `POST /api/services` - Create service (protected)
- `PUT /api/services/:id` - Update service (protected)
- `DELETE /api/services/:id` - Delete service (protected)

### Gallery
- `GET /api/gallery` - Get all gallery items
- `GET /api/gallery/:id` - Get single gallery item
- `POST /api/gallery` - Create gallery item (protected)
- `PUT /api/gallery/:id` - Update gallery item (protected)
- `DELETE /api/gallery/:id` - Delete gallery item (protected)

### Testimonials
- `GET /api/testimonials` - Get all testimonials
- `GET /api/testimonials/:id` - Get single testimonial
- `POST /api/testimonials` - Create testimonial (protected)
- `PUT /api/testimonials/:id` - Update testimonial (protected)
- `DELETE /api/testimonials/:id` - Delete testimonial (protected)

### Bookings
- `GET /api/bookings` - Get all bookings (protected)
- `GET /api/bookings/:id` - Get single booking (protected)
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking status (protected)
- `DELETE /api/bookings/:id` - Delete booking (protected)

### Contact
- `GET /api/contacts` - Get all contacts (protected)
- `POST /api/contacts` - Submit contact form

## 🎨 Design Theme

The website features a **luxury black and gold theme** with:
- Deep black backgrounds (#0a0a0a, #1a1a1a)
- Gold accents (#d4af37, #f4d03f)
- Glassmorphism effects with backdrop blur
- Elegant typography with Playfair Display and Poppins
- Smooth animations and transitions
- Premium feel throughout

## 📱 Responsive Design

The website is fully responsive across:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1440px+)

## 🚀 Deployment

### Frontend (Vercel)

1. Push your code to GitHub
2. Import project to Vercel
3. Set environment variables:
   - `VITE_API_URL` - Your backend API URL
4. Deploy

### Backend (Render)

1. Push your code to GitHub
2. Create new Web Service on Render
3. Connect your repository
4. Set build command: `cd backend && npm install`
5. Set start command: `cd backend && npm start`
6. Set environment variables
7. Deploy

### MongoDB Atlas

1. Create free cluster at mongodb.com/cloud/atlas
2. Get connection string
3. Update MONGODB_URI in backend .env

## 📧 Default Admin Credentials

After running the seed data script:
- **Email:** admin@theroyalcarnival.com
- **Password:** admin123

**⚠️ Change these credentials immediately in production!**

## 🛠️ Technologies Used

### Frontend
- React.js 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM 6
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- Bcrypt.js
- CORS
- Dotenv
- Express Validator

## 📄 License

This project is created for demonstration purposes.

## 👨‍💻 Author

Created for The Royal Carnival - Luxury Event Management Company

---

**The Royal Carnival** - Creating Magical Moments, One Event at a Time ✨