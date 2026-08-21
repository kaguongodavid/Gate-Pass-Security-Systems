# 🛡️ Gate Pass Security System

A full-stack visitor management system designed for 5-star hotels and secure estates. Visitors self-register at the gate, receive a printed gate pass, and security staff monitor all entries from an admin dashboard.

> Built to replace paper-based visitor logs with a modern, digital, real-time system.

## 🚀 Live Demo

🔗 Visitor Check-In: https://gate-pass-security-systems-nidb.vercel.app

🔗 Admin Dashboard: https://gate-pass-security-systems-nidb.vercel.app/admin/dashboard
Password: admin1234

## 💡 Problem It Solves

Most hotels and estates still use paper logbooks at the gate — slow, hard to search, easy to lose, and impossible to monitor remotely. This system gives security teams a real-time digital record of everyone who enters and exits, while letting visitors check themselves in quickly and professionally.

## ✨ Features

Visitor Gate Check-In (Self-Service)
- Visitors fill in their own details — no security guard needed to type for them
- 8-digit National ID validation — only numbers, exactly 8 digits
- Country code phone selector — supports Kenya, Uganda, Tanzania, Rwanda, and more
- Phone number validation — must be exactly 13 digits including country code
- ID/Passport scanner — uses device camera to scan ID document
- Automatic gate pass generation — unique gate pass number issued instantly
- Printable gate pass — clean printable format for physical verification

Admin Dashboard (Security Staff)
- Password-protected — only authorized staff can access
- Real-time visitor tracking — see who is currently inside
- Staff check-in/check-out — track employee attendance by department
- Vehicle logging — record vehicle registration, type, driver, parking location
- Search and filter — find any visitor, staff, or vehicle instantly
- Check Out button — mark visitors/staff as exited with timestamp
- Logout — secure session management

## 🔧 API Endpoints

Method | Endpoint | Description
POST | /api/visitors | Register a new visitor
GET | /api/visitors | Get all visitors
PUT | /api/visitors/:id/checkout | Check out a visitor
POST | /api/staff | Check in staff
GET | /api/staff | Get all staff records
PUT | /api/staff/:id/checkout | Check out staff
POST | /api/vehicles | Log a vehicle entry
GET | /api/vehicles | Get all vehicles
PUT | /api/vehicles/:id/exit | Log vehicle exit

## 📦 Tech Stack

Frontend: React, Tailwind CSS, React Router, Vercel
Backend: Node.js, Express.js, PostgreSQL (Neon), Render

## ⚙️ Run Locally

Frontend:
git clone https://github.com/kaguongodavid/Gate-Pass-Security-Systems.git
cd Gate-Pass-Security-Systems
npm install
npm start

Backend:
cd backend
npm install
npm run dev

Create a .env file in the backend folder:
PORT=5000
DATABASE_URL=your_postgresql_connection_string
FRONTEND_URL=http://localhost:3000

Visit http://localhost:3000 for the visitor kiosk
Visit http://localhost:3000/admin/dashboard for the admin panel

## 🔮 Roadmap

- QR code on gate pass for quick verification
- Print-optimized gate pass styling
- Reports and analytics page
- SMS/Email notification to host when visitor arrives
- Visitor blacklist/blocklist system
- Multiple gate/location support

## 👨‍💻 Author

David Kaguongo
GitHub: https://github.com/kaguongodavid
