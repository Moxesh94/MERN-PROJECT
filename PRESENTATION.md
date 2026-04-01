# Car Rental Management System
## Presentation Content

---

## 1. Problem Statement

In today's world, car rental businesses still rely on manual processes like paper-based booking, phone calls, and spreadsheets to manage their fleet and customers. This leads to several problems:

- **Double bookings** - Two customers booking the same car for the same dates
- **No real-time tracking** - Staff cannot see which cars are available right now
- **Manual calculations** - Calculating rental prices and revenue manually is error-prone
- **Poor customer experience** - Customers have to call or visit in person to book a car
- **No centralized records** - Booking history and customer data scattered across files

Our Car Rental Management System solves these problems by providing a web-based platform where customers can browse and book cars online, staff can manage bookings efficiently, and admins can monitor the entire business from a dashboard.

---

## 2. Technology Stack Explanation

We used the **MERN Stack** for this project:

### MongoDB (Database)
- NoSQL database that stores data in JSON-like documents
- We used it to store users, cars, and booking information
- It's flexible and easy to work with for web applications
- We used **Mongoose** as an ODM (Object Data Modeling) library to interact with MongoDB

### Express.js (Backend Framework)
- A lightweight web framework for Node.js
- We used it to create our REST API endpoints
- It handles routing, middleware, and HTTP requests/responses
- Makes it easy to build server-side applications

### React.js (Frontend Library)
- A JavaScript library for building user interfaces
- We used functional components and hooks (useState, useEffect)
- React Router for handling different pages
- Axios for making HTTP requests to our backend

### Node.js (Runtime Environment)
- JavaScript runtime that lets us run JavaScript on the server
- We used it to run our Express backend
- npm (Node Package Manager) for managing dependencies

### Additional Libraries Used
- **bcryptjs** - For hashing passwords securely
- **jsonwebtoken (JWT)** - For authentication tokens
- **cors** - For allowing frontend to communicate with backend
- **dotenv** - For managing environment variables

---

## 3. Working Methodology

We followed a step-by-step approach to build this project:

### Phase 1: Planning
- Identified the requirements and features needed
- Designed the database models (User, Car, Booking)
- Planned the API endpoints
- Decided on the folder structure

### Phase 2: Backend Development
1. Set up Node.js project with Express
2. Connected to MongoDB database
3. Created database models using Mongoose
4. Built authentication APIs (register, login, forgot password, etc.)
5. Built car management APIs (CRUD operations)
6. Built booking APIs (create, cancel, update status, payment)
7. Added middleware for authentication and authorization

### Phase 3: Frontend Development
1. Created React app using Create React App
2. Set up routing with React Router
3. Built authentication pages (Login, Register, Forgot Password)
4. Built car browsing and booking pages
5. Built admin and staff dashboards
6. Built management pages for cars, bookings, and users
7. Added search and pagination features

### Phase 4: Integration & Testing
1. Connected frontend to backend using Axios
2. Tested all features for each role (Customer, Staff, Admin)
3. Fixed bugs and improved error handling

---

## 4. Features Explanation

### Authentication Module
- **Register**: New customers can create an account
- **Login**: Users login with email and password, JWT token is generated
- **Forgot Password**: Users can request a password reset token
- **Reset Password**: Users can set a new password using the reset token
- **Change Password**: Logged-in users can change their password
- **Role-based Access**: Different features for Customer, Staff, and Admin

### Customer Features
- Browse available cars with images and prices
- Search cars by name or brand
- View detailed information about each car
- Book a car by selecting dates
- Make mock payments
- View booking history
- Cancel bookings

### Staff Features
- View dashboard with booking statistics
- Approve or reject booking requests
- Update rental status (Picked, Returned)
- Manage car availability
- View reports

### Admin Features
- Full dashboard with revenue and booking stats
- Add, edit, and delete vehicles
- Manage all users (change roles, delete)
- Monitor all bookings
- Generate revenue reports

### Search & Pagination
- Search cars by name or brand
- Paginated results (6 cars per page)
- Previous/Next page controls

### Mock Payment System
- Customers can "pay" for bookings with a button click
- Payment status is tracked (pending/completed)

---

## 5. Output & Conclusion

### What We Built
We successfully built a full-stack Car Rental Management System with the following achievements:

- **3 User Roles**: Customer, Staff, and Admin with different access levels
- **Complete Authentication**: Register, Login, Forgot/Reset/Change Password with JWT
- **Car Management**: Full CRUD operations with search and pagination
- **Booking System**: End-to-end booking flow with double-booking prevention
- **Dashboard**: Real-time stats showing total cars, bookings, and revenue
- **Responsive Design**: Works on different screen sizes

### Key Technical Achievements
- Secure password hashing using bcrypt
- JWT-based authentication with protected routes
- Role-based authorization on both frontend and backend
- Database validation and error handling
- RESTful API design

### Conclusion
This project demonstrates how the MERN stack can be used to build a practical, real-world application. The system automates the car rental process, reduces manual work, and provides a better experience for both customers and business operators.

---

## 6. Future Improvements

If we had more time, we could add these features:

1. **Real Payment Gateway**: Integrate Stripe or Razorpay for actual payments
2. **Email Notifications**: Send booking confirmations and reminders via email
3. **Image Upload**: Allow admins to upload car images instead of using URLs
4. **Reviews & Ratings**: Let customers rate and review cars after rental
5. **GPS Tracking**: Track car location using GPS
6. **Mobile App**: Build a React Native mobile app
7. **Advanced Reports**: Add charts and graphs for revenue analytics
8. **Multi-branch Support**: Support multiple rental locations
9. **Insurance Module**: Add insurance options during booking
10. **Discount & Coupons**: Add promotional discounts and coupon codes

---

## How to Run the Project

### Prerequisites
- Node.js installed
- MongoDB installed and running (or MongoDB Atlas account)

### Backend Setup
```
cd backend
npm install
npm run seed    (to add sample data)
npm start       (starts server on port 5000)
```

### Frontend Setup
```
cd frontend
npm install
npm start       (starts React app on port 3000)
```

### Default Login Credentials
| Role     | Email                  | Password  |
|----------|------------------------|-----------|
| Admin    | admin@carrental.com    | admin123  |
| Staff    | staff@carrental.com    | staff123  |
| Customer | (register a new one)   | -         |
