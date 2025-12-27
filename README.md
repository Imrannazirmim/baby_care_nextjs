# Care.xyz - Professional Care Services Platform

> A modern, full-stack web application for booking professional care services including baby care, elderly care, and sick people care services across Bangladesh.


## 📋 Table of Contents

-   [Overview](#overview)
-   [Key Features](#key-features)
-   [Tech Stack](#tech-stack)
-   [Project Structure](#project-structure)
-   [Installation](#installation)
-   [Configuration](#configuration)
-   [Usage](#usage)
-   [API Endpoints](#api-endpoints)
-   [Authentication](#authentication)
-   [Database Schema](#database-schema)
-   [Deployment](#deployment)
-   [Contributing](#contributing)

## 🎯 Overview

**Care.xyz** is a comprehensive care services booking platform that connects service seekers with professional caregivers. The application supports multiple care categories with flexible pricing models (hourly and daily rates) and provides a seamless booking experience with secure payment handling.

### Key Benefits

-   🔐 **Secure Authentication** - Email/password and Google OAuth integration
-   📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
-   ⚡ **Fast Performance** - Optimized with Next.js Server Components
-   🎨 **Beautiful UI** - Modern design with TailwindCSS
-   📊 **Booking Management** - Track and manage all service bookings
-   💳 **Payment Ready** - Integrated payment handling for care services

## ✨ Key Features

### User Management

-   ✅ User registration and authentication (Email & Google OAuth)
-   ✅ Secure password hashing with bcryptjs
-   ✅ User profile management
-   ✅ Session-based authentication with JWT

### Booking System

-   ✅ Browse available care services with detailed information
-   ✅ Dynamic pricing based on service type and duration
-   ✅ Create bookings with customizable dates, times, and locations
-   ✅ Real-time booking confirmation
-   ✅ View all personal bookings with filtering options
-   ✅ Cancel bookings with confirmation dialog
-   ✅ Booking status tracking (Pending, Confirmed, Completed, Cancelled)

### Service Management

-   ✅ Three care service categories:
    -   👶 Baby Care - Professional baby sitting and child care
    -   👴 Elderly Care - Compassionate senior citizen support
    -   🏥 Sick People Care - Medical assistance and patient care
-   ✅ Flexible pricing (hourly and daily rates)
-   ✅ Service features and detailed descriptions

### User Interface

-   ✅ Interactive dashboard for booking management
-   ✅ Beautiful SweetAlert2 modals for confirmations
-   ✅ Professional error handling and notifications
-   ✅ Loading states and transitions
-   ✅ Protected routes with authentication checks

## 🛠 Tech Stack

### Frontend

-   **Framework**: [Next.js 16.1.1](https://nextjs.org/) - React framework with App Router
-   **React**: 19.2.3 - Modern UI library
-   **Styling**: [TailwindCSS 4](https://tailwindcss.com/) - Utility-first CSS framework
-   **UI Components**: [SweetAlert2 11.26.17](https://sweetalert2.github.io/) - Beautiful modals and alerts
-   **Icons**: [react-icons 5.5.0](https://react-icons.github.io/react-icons/) - Popular icon library

### Backend

-   **Runtime**: Node.js with Next.js API Routes
-   **Authentication**: [NextAuth.js 4.24.13](https://next-auth.js.org/) - JWT-based authentication
-   **OAuth**: Google OAuth 2.0 integration
-   **Password Hashing**: [bcryptjs 3.0.3](https://github.com/dcodeIO/bcrypt.js) - Secure password encryption

### Database

-   **Database**: [MongoDB 7.0.0](https://www.mongodb.com/) - NoSQL document database
-   **Driver**: MongoDB Node.js driver
-   **Collections**: Users, Bookings, Services

### Development & DevOps

-   **Package Manager**: npm
-   **Code Quality**: ESLint with Next.js config
-   **Build Tool**: SWC (Next.js built-in)
-   **Deployment**: Vercel-ready

## 📂 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth-related pages (login, signup)
│   ├── api/                      # API routes
│   │   ├── auth/[...nextauth]/   # NextAuth configuration
│   │   ├── bookings/             # Booking endpoints
│   │   ├── services/             # Service endpoints
│   │   └── users/                # User endpoints
│   ├── booking/                  # Booking pages
│   │   └── [service_id]/         # Dynamic booking form
│   ├── my-bookings/              # User's booking dashboard
│   ├── service/                  # Service listing
│   ├── layout.jsx                # Root layout
│   ├── page.jsx                  # Home page
│   ├── globals.css               # Global styles
│   ├── not-found.jsx             # 404 page
│   └── providers.js              # React providers
├── components/                   # Reusable React components
│   ├── Header.jsx                # Navigation header
│   ├── Footer.jsx                # Footer component
│   ├── Banner.jsx                # Hero banner
│   ├── Services.jsx              # Services grid
│   ├── ServiceCard.jsx           # Individual service card
│   ├── About.jsx                 # About section
│   ├── Testimonials.jsx          # User testimonials
│   ├── BookingForm.jsx           # Booking form component
│   └── ProtectedRoute.jsx        # Auth protection wrapper
├── lib/                          # Utility functions
│   ├── auth.js                   # NextAuth configuration
│   ├── mongodb.js                # MongoDB connection
│   ├── data.js                   # Static data
│   └── email.js                  # Email utilities (optional)
├── models/                       # Database models
│   ├── User.js                   # User schema and operations
│   ├── Booking.js                # Booking schema and operations
│   └── Service.js                # Service schema and operations
├── utils/                        # Helper utilities
│   ├── constants.js              # Application constants
│   └── validation.js             # Form validation functions
├── public/                       # Static assets
├── package.json                  # Dependencies and scripts
└── next.config.mjs               # Next.js configuration
```

## 🚀 Installation

### Prerequisites

-   Node.js 18+ or higher
-   npm or yarn
-   MongoDB 7.0+ (local or cloud)
-   Google OAuth credentials (optional, for Google login)

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/care-xyz.git
cd baby-care
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/caredb

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Application
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Step 4: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## ⚙️ Configuration

### Environment Variables

| Variable               | Required    | Description                        |
| ---------------------- | ----------- | ---------------------------------- |
| `MONGODB_URI`          | ✅ Yes      | MongoDB connection string          |
| `NEXTAUTH_URL`         | ✅ Yes      | Application URL for authentication |
| `NEXTAUTH_SECRET`      | ✅ Yes      | Secret key for JWT signing         |
| `GOOGLE_CLIENT_ID`     | ⚠️ Optional | Google OAuth client ID             |
| `GOOGLE_CLIENT_SECRET` | ⚠️ Optional | Google OAuth client secret         |
| `NEXT_PUBLIC_BASE_URL` | ✅ Yes      | Public base URL for API calls      |

### Database Setup

MongoDB automatically initializes services on first run. To manually initialize:

```bash
node scripts/migrate-bookings.js
```

## 📖 Usage

### For End Users

1. **Sign Up**

    - Click "Sign Up" on the home page
    - Enter email and password, or use Google OAuth
    - Complete your profile

2. **Browse Services**

    - View available care services on the home page
    - Click on a service to see detailed information
    - Check pricing and features

3. **Book a Service**

    - Click "Book Now" on a service
    - Fill in booking details (dates, time, location)
    - Review booking summary
    - Confirm booking

4. **Manage Bookings**
    - Go to "My Bookings" dashboard
    - View all your bookings and their status
    - Cancel bookings if needed
    - Track booking history

### For Developers

#### Creating a New Service

```javascript
// In src/models/Service.js
const newService = {
    name: "Service Name",
    slug: "service-slug",
    description: "Short description",
    fullDescription: "Detailed description",
    pricePerHour: 150,
    pricePerDay: 2000,
    features: ["Feature 1", "Feature 2"],
    image: "/images/service.jpg",
    createdAt: new Date(),
};
```

#### Creating a Booking Programmatically

```javascript
const booking = await createBooking({
    userId: user._id.toString(),
    serviceId: serviceId,
    serviceName: "Service Name",
    dates: { start: new Date(), end: new Date() },
    time: "09:00 AM - 05:00 PM",
    location: { area, city, district, division },
    duration: 1,
    durationType: "hourly", // or 'daily'
    totalCost: 150,
});
```

## 🔌 API Endpoints

### Authentication

```
POST   /api/auth/signin          - Login user
POST   /api/auth/signup          - Register new user
POST   /api/auth/signout         - Logout user
GET    /api/auth/session         - Get current session
```

### Bookings

```
GET    /api/bookings             - Get user's bookings
POST   /api/bookings             - Create new booking
GET    /api/bookings/:id         - Get booking details
PATCH  /api/bookings/:id         - Update booking (cancel)
DELETE /api/bookings/:id         - Delete booking
```

### Services

```
GET    /api/services             - Get all services
GET    /api/services/:id         - Get service details
```

### Users

```
GET    /api/users/profile        - Get user profile
PATCH  /api/users/profile        - Update user profile
```

## 🔐 Authentication

### NextAuth.js Configuration

The application uses **NextAuth.js** with JWT strategy:

-   **Providers**: Email/Password (Credentials) & Google OAuth
-   **Session Strategy**: JWT
-   **Password Hashing**: bcryptjs
-   **Secure**: HTTPS-only cookies, CSRF protection

### Protected Routes

Routes requiring authentication:

-   `/my-bookings` - User's booking dashboard
-   `/booking/[service_id]` - Booking form
-   `/profile` - User profile

Use the `ProtectedRoute` component to protect pages:

```jsx
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ProtectedPage() {
    return (
        <ProtectedRoute>
            <YourComponent />
        </ProtectedRoute>
    );
}
```

## 📊 Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  email: String,
  password: String (hashed),
  name: String,
  contact: String,
  nid: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Bookings Collection

```javascript
{
  _id: ObjectId,
  userId: String,
  serviceId: ObjectId,
  serviceName: String,
  dates: {
    start: Date,
    end: Date
  },
  time: String,
  location: {
    area: String,
    city: String,
    district: String,
    division: String
  },
  duration: Number,
  durationType: String, // 'hourly' or 'daily'
  totalCost: Number,
  status: String, // 'Pending', 'Confirmed', 'Completed', 'Cancelled'
  createdAt: Date,
  updatedAt: Date
}
```

### Services Collection

```javascript
{
  _id: ObjectId,
  name: String,
  slug: String,
  description: String,
  fullDescription: String,
  pricePerHour: Number,
  pricePerDay: Number,
  features: [String],
  image: String,
  createdAt: Date
}
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**

```bash
git push origin main
```

2. **Import to Vercel**

    - Go to [vercel.com](https://vercel.com)
    - Click "New Project" and select your GitHub repo
    - Configure environment variables
    - Click "Deploy"

3. **Set Production Environment Variables**
    - Add all `.env.local` variables in Vercel dashboard
    - Use production MongoDB URI
    - Set `NEXTAUTH_URL` to your production domain

### Build & Test Locally

```bash
npm run build
npm start
```

### Docker Deployment

```bash
docker build -t care-xyz .
docker run -p 3000:3000 care-xyz
```

## 🧪 Testing

### Run Linter

```bash
npm run lint
```

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## 📦 Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm start`     | Start production server  |
| `npm run lint`  | Run ESLint               |

## 🔒 Security Features

-   ✅ Secure JWT-based authentication
-   ✅ bcryptjs password hashing
-   ✅ Session validation on every request
-   ✅ CSRF protection via NextAuth.js
-   ✅ XSS protection with React's built-in escaping
-   ✅ Secure HTTP-only cookies
-   ✅ MongoDB connection security
-   ✅ Input validation and sanitization
-   ✅ Protected API endpoints
-   ✅ Secure OAuth integration

## 🎨 UI/UX Features

-   ✅ Beautiful SweetAlert2 modals
-   ✅ Smooth loading states
-   ✅ Responsive design (mobile-first)
-   ✅ Accessible components
-   ✅ Professional color scheme
-   ✅ Smooth transitions and animations
-   ✅ Error handling and notifications
-   ✅ Form validation feedback

## ⚡ Performance Optimizations

-   ✅ Server-side rendering with Next.js
-   ✅ Automatic code splitting
-   ✅ Image optimization
-   ✅ CSS minification (SWC)
-   ✅ JavaScript minification
-   ✅ React Strict Mode
-   ✅ Efficient database queries
-   ✅ Connection pooling

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support & Contact

-   📧 Email: support@care-xyz.com
-   💬 GitHub Issues: [Report issues](https://github.com/yourusername/care-xyz/issues)
-   📖 Documentation: [Wiki](https://github.com/yourusername/care-xyz/wiki)

## 🙏 Acknowledgments

-   [Next.js](https://nextjs.org/) - React framework
-   [MongoDB](https://www.mongodb.com/) - Database
-   [NextAuth.js](https://next-auth.js.org/) - Authentication
-   [TailwindCSS](https://tailwindcss.com/) - Styling
-   [SweetAlert2](https://sweetalert2.github.io/) - Modals

---

**Made with ❤️ by the Care.xyz Team**

Last Updated: December 27, 2025
