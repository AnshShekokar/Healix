# 🏥 Healix - Doctor Appointment Booking & Healthcare Management System

### Introduction

Healix is a full-stack, enterprise-grade healthcare web application designed to simplify doctor appointment scheduling, doctor profile management, and administrative tracking.

The platform brings together patients, medical professionals, and administrators under a single unified portal. By leveraging modern web technologies, secure payment gateways, and cloud storage, Healix ensures a frictionless healthcare experience from finding a doctor to making a secure payment.

### 🌐 Live Demo

| Service | URL | Description |
| :--- | :--- | :--- |
| **Patient Portal** | [https://healix-16ym.onrender.com](https://healix-16ym.onrender.com) | Browse doctors by speciality, view live-synced slots, book appointments, and pay via Razorpay |
| **Admin & Doctor Portal** | [https://healix-admin-ty3d.onrender.com](https://healix-admin-ty3d.onrender.com) | Manage doctors, track all bookings, update availability, and view doctor earnings |
| **Backend API Health** | [https://prescripto-backend-l6z8.onrender.com/api/health](https://prescripto-backend-l6z8.onrender.com/api/health) | Express API & MongoDB Atlas connection health check |

> **Note:** Hosted on Render's free tier—if the backend has been idle for 15+ minutes, the initial data fetch can take ~30–60 seconds to wake the service up. You can create a test patient account directly via **Sign Up** on the Patient Portal.

---

# The Problem

Navigating the healthcare scheduling process is often tedious for patients, doctors, and administrative teams alike.

Common issues include:

* Long waiting times and difficulty finding specialized doctors nearby.
* Lack of real-time visibility into doctors' availability schedules.
* Inefficient management of patient records, profile info, and appointment history.
* Manual and unorganized scheduling systems for doctors.
* Absence of a secure, integrated payment system to process consultation fees.
* No centralized administrative dashboard to manage doctors, patients, and bookings.

As a result, patients experience delays in critical care, while doctors struggle with overlapping bookings or empty slots.

---

# Our Solution

Healix streamlines and automates the entire patient-to-doctor booking lifecycle.

Users can:

* **Browse & Filter Doctors:** Search for top doctors filterable by medical specialities (e.g., General Physician, Gynecologist, Dermatologist, Pediatrician, Neurologist, Gastroenterologist).
* **Book Slots in Real-Time:** Select and book specific appointment slots interactively by viewing real-time availability.
* **Secure Online Payments:** Make instant, secure online payments for appointments via Razorpay.
* **Manage Patient Accounts:** Update personal profiles, track booking history, and cancel appointments with ease.
* **Access Doctor Portals:** Track daily appointments, earnings, update profile fees, and toggle availability.
* **Central Admin Controls:** Onboard new doctors, toggle availability, cancel appointments, and monitor key statistics.

The system ensures patients easily secure timely consultations while doctors run optimized practices.

---

# Key Features

### 🔐 Multi-Role Authentication System

* Patient Signup & Login with JWT-secured authentication.
* Secure Doctor Login to access their dedicated management panel.
* Secure Admin Login (configured via environment variables) for central oversight.

### 📅 Dynamic Appointment Booking

* Slot booking system that updates doctor availability in real-time.
* Interactive appointment scheduler showing date-wise and hour-wise open slots.
* Booking confirmation, cancellation, and slot releasing functionality.

### 💳 Secure Payment Gateway

* Integrated with Razorpay API.
* Real-time payment verification for consultation fees.
* Automated payment status updates for appointments.

### 🩺 Doctor Management Portal

* Dashboard displaying earnings, patient counts, and latest appointment requests.
* Detailed appointment history and completion tracking.
* Doctor Profile update mechanism (fees, address, availability status).

### 🖥️ Central Admin Dashboard

* Statistics cards for Doctors, Appointments, and Patients.
* Doctor onboarding system with image uploading.
* Full access to appointment history with cancellation controls.

### ☁️ Cloud Media Integration

* Automated profile and doctor photo uploads via Cloudinary.
* Secure storage for high-quality images.

---

# Technology Stack

### Frontend & Admin Panel

* **React.js** (React 19)
* **Tailwind CSS** (v4)
* **React Router DOM** (v7)
* **Axios** (HTTP client)
* **Anime.js** (Micro-animations and transitions)
* **React-toastify** (Instant notifications)

### Backend

* **Node.js**
* **Express.js**
* **Multer** (multipart form-data handling)
* **validator** (input validation & email verification)
* **bcrypt** (password hashing)

### Database

* **MongoDB & Mongoose** (object data modeling)

### Third-Party Services

* **Razorpay API** (payment processing)
* **Cloudinary API** (image cloud storage)

---

# Workflow

```text
       Patient Signup / Login
                 ↓
      Browse Specialized Doctors
                 ↓
    Select Date & Available Slot
                 ↓
    Confirm & Pay via Razorpay
                 ↓
Doctor Completes or Patient Cancels
                 ↓
Slots Released & Earnings Updated
```

---

# Key Highlights 🌟

### Interactive & Responsive UI

Fully responsive web design built with Tailwind CSS, optimized for mobile, tablet, and desktop layouts.

### Real-Time Availability Updates

Never double-book. Real-time availability tracking automatically locks booked slots and releases them upon cancellation.

### Micro-Animations

Enriched with Anime.js transitions to deliver premium, smooth, and modern page transitions (such as in the About page).

### Razorpay Integration

Frictionless payment integration to pay fees securely, with automated verification.

### Secure File Upload

Automatic local storage cleanup after file upload to Cloudinary, ensuring zero server clutter.

---

# Installation / Quickstart

### Prerequisites

Make sure you have Node.js, npm, and MongoDB installed on your system.

### 1. Clone Repository

```bash
# Clone the repository
git clone https://github.com/AnshShekokar/Healix.git

# Navigate to the workspace
cd Healix
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory and configure the variables:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key
ADMIN_EMAIL=admin@healix.com
ADMIN_PASSWORD=your_admin_password
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CURRENCY=INR
```

Optional: Seed initial mock doctor data:
```bash
node seed-doctors.js
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend/` directory:

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### 4. Admin Setup

```bash
cd ../admin
npm install
```

Create a `.env` file in the `admin/` directory:

```env
VITE_BACKEND_URL=http://localhost:4000
```

### 5. Running the Application

```bash
# Start Backend (from backend directory)
npm run server

# Start Frontend (from frontend directory)
npm run dev

# Start Admin Panel (from admin directory)
npm run dev
```

---

# Built For

Patients • Doctors • Clinic Administrators • Healthcare Providers • Medical Centers

### Smart Scheduling. Seamless Care. 🚀
