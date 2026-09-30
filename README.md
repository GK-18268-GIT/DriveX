# DriveX

A full-stack vehicle booking and driver assignment platform for a fictional Sri Lankan vehicle rental and tour company. Customers book vehicles for trips, and admins manage the fleet, drivers, assignments, users, and payments.

Built with the **PERN** stack (PostgreSQL, Express, React, Node.js) as a learning project.

---

## Features

### Customer
- Register and log in (with password validation on both client and server)
- Book a vehicle by picking pickup and drop-off locations on a map
- Automatic distance and tariff calculation
- Choose a payment method (cash or card)

### Admin
- Manage vehicles (CRUD, soft deletion for fleet records)
- Manage drivers (CRUD)
- Assign drivers to bookings
- Manage users
- Update and override booking payment status

### Platform
- JWT-based authentication
- Role-based access control (customer / admin)
- Map-based location picking (Leaflet + Nominatim geocoding)
- Driving distance via OSRM
- Tariff calculation built with the Factory, Strategy, and Template Method design patterns

---

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React (Vite), React Router, Tailwind CSS, Leaflet |
| Backend | Node.js, Express, bcrypt, JWT |
| Database | PostgreSQL |
| External services | Nominatim (geocoding), OSRM (routing) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd drivex
```

### 2. Set up the database

```bash
psql -U postgres
CREATE DATABASE drivex;
\q
```

Then run your schema file to create the tables:

```bash
psql -U postgres -d drivex -f backend/db/schema.sql
```

### 3. Configure environment variables

Create a `.env` file inside `backend/`:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/drivex
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
```

### 4. Install and run the backend

```bash
cd backend
npm install
npm run dev
```

### 5. Install and run the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and the API at `http://localhost:5000`.

---

## Project Structure

```
drivex/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── db/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── index.html
└── README.md
```

> Adjust this tree to match your actual folder layout.

---

## Payment Logic

Payment status is derived automatically based on role and payment method:

| Role | Method | Resulting status |
|------|--------|------------------|
| Customer | Cash | `PENDING` |
| Customer | Card | `PAID` (simulated) |
| Admin | Any | Can override, validated against a whitelist of allowed statuses |

The database enforces valid values for `payment_method` and `payment_status` using PostgreSQL `CHECK` constraints.

---

## API Overview

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/login` | Log in and receive a JWT | Public |
| PATCH | `/bookings/:id/payment` | Update payment status | Authenticated |

> Add the remaining endpoints (vehicles, drivers, assignments, users, bookings) as you finalize them.

Send the JWT in the `Authorization` header:

```
Authorization: Bearer <token>
```

### Example (PowerShell)

```powershell
curl.exe -X PATCH http://localhost:5000/bookings/1/payment `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer <token>" `
  -d '{\"paymentStatus\": \"PAID\"}'
```

---

## Design Decisions

- **JWT over session cookies** for stateless authentication
- **Soft deletion** for fleet records so booking history stays intact
- **Map-based location picking** instead of manual distance entry
- **Role-based access control** enforced through middleware

---

## Roadmap

- [ ] Real payment gateway integration
- [ ] Booking history and status tracking for customers
- [ ] Admin dashboard with summary statistics
- [ ] Automated tests
- [ ] Deployment

---

## Author

**Gayantha Kavinda (GK)**, Software Engineering graduate

---

## License

This project is for educational purposes. Add a license of your choice (for example MIT) before publishing.
