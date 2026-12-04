# Car Repair Booking System

## Project Description
A web-based system for booking and managing car repair and maintenance services. Customers can schedule vehicle service appointments online, while administrators and service providers manage bookings through dedicated authentication portals.

## Technologies Used
- **Frontend:** React, Vite, HTML5, CSS3, JavaScript
- **Backend & Database:** Supabase (Database & Authentication)
- **Deployment & Tooling:** Vercel, ESLint, Git, GitHub

## Features
- **Online Service Booking:** Schedule car repair and routine maintenance appointments through a responsive web interface.
- **Authentication Portals:** Dedicated user and admin sign-in workflows powered by Supabase.
- **Booking Management:** View, track, and manage scheduled repair and maintenance requests.
- **Cloud Deployment:** Production build hosted on Vercel.

## Execution Instructions
1. **Clone the repository:**
   ```bash
    git clone https://github.com/hitesh2114c-cmd/car-repair-booking-system.git
   cd car-repair-booking-system
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment variables:**
   Create a `.env` file in the root directory and add your Supabase credentials (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`).
4. **Start the development server:**
   ```bash
   npm run dev
   ```
