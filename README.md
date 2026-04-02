
#  Real Estate Buyer Portal

A full-stack property management platform featuring secure authentication, role-based dashboards, and a personalized experience for Buyers, Sellers, and Mediators.

---

##  Features

###  Authentication & Security
* **JWT Authentication:** Secure sessions handled via **httpOnly cookies** to mitigate XSS risks.
* **Secure Storage:** Industry-standard password hashing using `bcrypt`.

###  User Dashboards
* **Personalized Views:** Dynamic dashboards that display user profiles and relevant data.
* **Buyer Favorites:** Add or remove properties from a personal wishlist with restricted owner-only access.

---

##  Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Axios, React Router DOM |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Auth/Security** | JSON Web Tokens (JWT), Bcrypt, Cookie-Parser |

---

##  Environment Configuration

Before running the application, create a `.env.development.local` file in the **backend** directory:

```env example 
PORT=8000
NODE_ENV=development
DB_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_string
```

---

##  Setup Instructions

### 1️. Clone the Repository
```bash
git clone [https://github.com/sunil2002k/online-assessment.git](https://github.com/sunil2002k/online-assessment.git)
cd online-assessment
```

### 2️. Backend Installation
Open a terminal and run:
```bash
cd backend
npm install
npm run dev
```
*The server will start on port **8000**.*

### 3️. Frontend Installation
Open a **new** terminal window and run:
```bash
cd frontend
npm install
npm run dev
```
*The client will typically start on port **5173** (Vite).*

---

## 📂 Project Structure

```text
online-assessment/
├── backend/
|   |__ index.js
│   ├── models/      # Database schemas (User, Property)
│   ├── routes/      # API endpoints
│   ├── middlewares/  # Auth & validation logic
│   └── controllers/ # Business logic
└── frontend/
    ├── src/
    │   ├── pages/      # Dashboard, Login, Signup
    │   └── services/   # API configuration
```

---

## 📡 API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|------------|
| POST   | /api/v1/auth/sign-up   | Public        | Register a new user account |
| POST   | /api/v1/auth/sign-in   | Public        | Login user and return authentication cookie |
| POST   | /api/v1/auth/sign-out  | Authenticated | Logout user (clear JWT cookie) |
| GET    | /api/v1/users/me       | Authenticated | Get current logged-in user profile |
| POST   | /api/v1/favourites/:id | Buyer         | Add property to favourites |
| DELETE | /api/v1/favourites/:id | Buyer         | Remove property from favourites |
---
