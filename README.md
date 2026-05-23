# Trav.com - Travel Booking Application

A full-stack travel booking application with flights, trains, buses, and hotels. Built with Node.js/Express backend and vanilla JavaScript frontend.

## Features

- **User Authentication**: Register, login, profile management
- **Flight Booking**: Search, view details, book flights
- **Train Booking**: Search and book train tickets
- **Bus Booking**: Search and book bus tickets
- **Hotel Booking**: Search hotels, view details, book rooms
- **Saved Items**: Save favorite flights, hotels, etc.
- **Booking Management**: View all bookings, boarding passes
- **Promotions**: Special deals and discounts
- **Responsive Design**: Mobile-first UI matching the provided design

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled

### Frontend
- Vanilla JavaScript (SPA)
- CSS3 with custom properties
- Font Awesome icons
- Google Fonts (Poppins)
- Mobile-first responsive design

## Project Structure

```
travel-app/
├── backend/
│   ├── server.js          # Main server file
│   ├── package.json       # Dependencies
│   ├── .env              # Environment variables
│   ├── seed.js           # Database seeder
│   ├── models/
│   │   ├── User.js       # User model
│   │   ├── Flight.js     # Flight model
│   │   ├── Train.js      # Train model
│   │   ├── Bus.js        # Bus model
│   │   ├── Hotel.js      # Hotel model
│   │   └── Booking.js    # Booking model
│   ├── routes/
│   │   ├── auth.js       # Auth routes
│   │   ├── flights.js    # Flight routes
│   │   ├── trains.js     # Train routes
│   │   ├── buses.js      # Bus routes
│   │   ├── hotels.js     # Hotel routes
│   │   ├── bookings.js   # Booking routes
│   │   ├── users.js      # User routes
│   │   └── promos.js     # Promo routes
│   └── middleware/
│       └── auth.js       # Auth middleware
│
└── frontend/
    ├── index.html        # Main HTML file
    ├── styles.css        # All styles
    └── app.js            # Complete SPA application
```

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file (already included):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/travel_booking
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=30d
```

4. Seed the database:
```bash
npm run seed
```

5. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. The frontend is static HTML/CSS/JS. You can serve it using any static server:
```bash
# Using Python 3
python -m http.server 3000

# Using Node.js npx
npx serve .

# Or simply open index.html in a browser
```

The frontend will run on `http://localhost:3000` (or just open index.html directly)

### Demo Credentials
- Email: edward@hello.com
- Password: password123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Change password

### Flights
- `GET /api/flights` - Get all flights (with filters)
- `GET /api/flights/:id` - Get single flight
- `GET /api/flights/:id/seats` - Get available seats
- `GET /api/flights/search/cities` - Search cities

### Trains
- `GET /api/trains` - Get all trains (with filters)
- `GET /api/trains/:id` - Get single train
- `GET /api/trains/:id/seats` - Get available seats

### Buses
- `GET /api/buses` - Get all buses (with filters)
- `GET /api/buses/:id` - Get single bus
- `GET /api/buses/:id/seats` - Get available seats

### Hotels
- `GET /api/hotels` - Get all hotels (with filters)
- `GET /api/hotels/:id` - Get single hotel
- `GET /api/hotels/search/cities` - Search cities

### Bookings
- `GET /api/bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Users
- `GET /api/users/profile` - Get profile with stats
- `GET /api/users/saved` - Get saved items
- `POST /api/users/saved` - Toggle saved item

### Promos
- `GET /api/promos` - Get all promotions

## Screens

1. **Onboarding** - Welcome slides
2. **Login/Register** - Authentication
3. **Home** - Hero, search, categories, promos, popular items
4. **Search** - Flight/train/bus/hotel search forms
5. **Results** - Filtered listings
6. **Detail** - Item details with booking button
7. **Booking** - Passenger details form
8. **Checkout** - Payment method selection
9. **Success** - Booking confirmation
10. **Saved** - Favorite items
11. **Bookings** - All bookings with boarding passes
12. **Profile** - User profile and settings
13. **Boarding Pass** - Digital ticket display

## Design

The application follows a clean, modern mobile-first design with:
- Primary color: #5ED4E0 (teal)
- Secondary color: #FF8C69 (coral)
- Accent color: #FFB347 (orange)
- Light backgrounds with card-based UI
- Smooth animations and transitions
- Bottom navigation for easy access

## License

MIT License
