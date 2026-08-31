# 📚 LibriConnect

<div align="center">

![LibriConnect Banner](https://img.shields.io/badge/LibriConnect-Peer--to--Peer%20Book%20Rental-amber?style=for-the-badge&logo=bookstack)

**Empowering readers to discover, rent, share, and connect through books.**

[![Live Demo](https://img.shields.io/badge/Live-Demo%20on%20GitHub%20Pages-emerald?style=for-the-badge&logo=githubpages)](https://suryawanshishri66-glitch.github.io/LibriConnect/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

</div>

---

## ✨ Overview

**LibriConnect** is a modern, responsive **Peer-to-Peer (P2P) Book Rental Platform** designed to connect book enthusiasts within local communities. Whether you're looking to rent bestseller novels at affordable daily rates or list your personal library to earn passive income, LibriConnect makes reading accessible, collaborative, and sustainable.

---

## 🚀 Live Demo

Experience the live application hosted on GitHub Pages:  
👉 **[https://suryawanshishri66-glitch.github.io/LibriConnect/](https://suryawanshishri66-glitch.github.io/LibriConnect/)**

---

## 🌟 Key Features

### 📖 1. Discover & Browse Library
- **Smart Filtering & Search**: Instant real-time filtering by genre (*Fiction, Non-Fiction, Sci-Fi, Biography, Self-Help, Classic*) and search keyword.
- **Detailed Book View**: View author info, rental rates, owner details, and availability status.

### 🛒 2. Seamless Multi-Step Checkout Flow
- **Step 1: Rental Duration Slider**: Interactive duration slider (1–30 days) with real-time issue & return date previews.
- **Step 2: Delivery Details**: Address, city, and pincode configuration.
- **Step 3: Integrated Payment Options**: Select between **UPI QR Code** (GPay, Paytm, PhonePe) and **Credit/Debit Card**.

### 💼 3. Member Wallet & Account Management
- **User Authentication**: Built-in login and registration system with persistent session storage.
- **Digital Wallet**: Real-time balance tracking for rentals and earnings.

### ➕ 4. List Your Personal Library
- **Earn from Your Books**: Easily list your books for rent by setting daily rental rates, late fees, category, and cover image URLs.
- **Owner Dashboard**: Track active rentals, total earnings, and manage listed books.

### 👥 5. Community Reading Hubs
- **Book Clubs & Communities**: Join themed reading circles (*e.g., Sci-Fi Enthusiasts, Tech & Startup Reads, Classic Literature Club*).
- **Create Custom Groups**: Start your own reading community with custom descriptions.

### 🔄 6. Smart Return & Late Fee Simulator
- **Flexible Return System**: Track due dates and simulate book returns.
- **Automated Late Fee Calculation**: Automatic overdue detection and fee adjustment.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: HTML5, Vanilla JavaScript (ES6+), Tailwind CSS (via CDN)
- **Icons**: [Lucide Icons](https://lucide.dev/)
- **Typography**: Inter / System UI Font Stack
- **State & Storage**: Browser `localStorage` for persistent auth, rentals, wallet, and communities
- **Deployment**: GitHub Pages

---

## 📁 Repository Structure

```
LibriConnect/
├── index.html          # Main application layout, SPA view containers, & modals
├── css/
│   └── style.css       # Custom styles, smooth transitions, and animations
├── js/
│   ├── auth.js         # Authentication logic, user session, wallet management
│   └── script.js       # App state, routing, checkout flow, & community features
├── .gitignore          # Excluded system & editor files
└── README.md           # Documentation
```

---

## ⚡ Quick Start (Run Locally)

No build tools or node server installation required!

1. **Clone the repository**:
   ```bash
   git clone https://github.com/suryawanshishri66-glitch/LibriConnect.git
   ```
2. **Navigate into the directory**:
   ```bash
   cd LibriConnect
   ```
3. **Open in browser**:
   - Double-click `index.html` to open directly in any modern browser, **OR**
   - Use VS Code **Live Server** extension, **OR**
   - Run a quick local server using Python / Node:
     ```bash
     npx serve .
     ```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to check the [issues page](https://github.com/suryawanshishri66-glitch/LibriConnect/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  Crafted with ❤️ for book lovers everywhere.
</div>
