# ShelfLife — Smart Pantry & Expiry Tracker

## Screenshots
### 1. Login & Register
<img width="1920" height="1020" alt="Screenshot 2026-12-23 001002" src="https://github.com/user-attachments/assets/ec06c356-156d-4377-8125-1343f622010d" />

### 2. Household Setup
<img width="1920" height="1020" alt="Screenshot 2026-12-23 001245" src="https://github.com/user-attachments/assets/8e5f14d7-7345-4af1-aa46-043c9ffcc9c2" />

### 3. Main Pantry Dashboard & Shopping List
<img width="1920" height="1020" alt="Screenshot 2026-12-22 234258" src="https://github.com/user-attachments/assets/8e8f10e4-5967-48bf-99a1-adc6d13dd620" />


A full-stack MERN application to track pantry items, monitor expiry dates in real time, and manage a shared household shopping list.

## Features
- **Authentication:** Secure Register, Login, and Logout using JWT.
- **Household Sharing:** Create a household or join an existing one using a unique invite code to share one pantry and shopping list.
- **Dynamic Expiry Tracking:** Automatically categorizes items as **Fresh**, **Expiring Soon**, or **Expired** based on expiry date and alert threshold.
- **Inventory Management:** Full CRUD operations with category filters (`Dairy`, `Produce`, `Groceries`, `Medicine`, `Snacks`), search, and quick `-` / `+` quantity controls.
- **Auto-Restock & Shared Shopping List:** Items automatically move to the shared shopping list when stock drops to or below the low-stock threshold. Manual additions and check-offs are also supported.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **Auth:** JSON Web Tokens (JWT)

## Local Setup
1. **Clone the repository**
   ```bash
   git clone [https://github.com/vaidehee28/shelflife-mern.git](https://github.com/vaidehee28/shelflife-mern.git)
   cd shelflife-mern
