# 🏦 EMI Store

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.0-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

A professional MERN stack application featuring a modern E-commerce experience with integrated EMI plans backed by mutual funds.

---

## ✨ Key Features

- 🚀 **Modern Tech Stack**: Built with Next.js 15 (App Router) and Tailwind CSS 4.0.
- 📱 **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.
- 🎨 **Premium UI/UX**: Smooth animations powered by **Framer Motion** and icons by **Lucide React**.
- 🛠️ **Dynamic Product Pages**: Automatic generation of SEO-friendly product URLs.
- 🔢 **EMI Calculator**: Real-time monthly cost calculation with flexible interest rates and terms.
- 🛒 **Cart & Auth**: Complete user flow from registration to checkout with cart persistence.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/)
- **Styling**: [Tailwind CSS 4.0](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [React Context API / Redux]
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/)
- **ORM**: [Mongoose](https://mongoosejs.com/)
- **Authentication**: [JWT & BcryptJS]

---

## 📁 Project Structure

```text
EMI_Store/
├── client/                # Next.js Frontend
│   ├── app/               # App Router pages
│   ├── components/        # Reusable UI components
│   ├── lib/               # Utility functions
│   └── public/            # Static assets
└── server/                # Express Backend
    ├── models/            # Mongoose schemas
    ├── routes/            # API endpoints
    ├── middleware/        # Auth & validation
    └── seed.js            # Database seeding script
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or Atlas)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd EMI_Store
   ```

2. **Backend Configuration**
   ```bash
   cd server
   npm install
   # Create a .env file with your MONGO_URI and JWT_SECRET
   node seed.js    # Populate the database with initial products
   npm run dev     # Start with Nodemon
   ```
   *The server runs on http://localhost:5000*

3. **Frontend Configuration**
   ```bash
   cd ../client
   npm install
   npm run dev     # Start the development server
   ```
   *The client runs on http://localhost:3000 (standard) or http://localhost:3001*

---

## 📡 API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/products` | `GET` | Fetch all products |
| `/api/products/:slug` | `GET` | Get specific product details |
| `/api/auth/register` | `POST` | Register a new user |
| `/api/auth/login` | `POST` | User authentication |
| `/api/cart` | `GET/POST` | Manage user cart items |

---

## 📜 License
Distributed under the **MIT License**.

---

Built with ❤️ for a seamless shopping experience.
