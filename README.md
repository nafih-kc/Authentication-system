# AuthVault: React Authentication System

## Registration example

![Registration](registration.png)

A complete authentication system built with React. Users can register, log in, view a protected profile dashboard, and log out. Data is stored in a fake backend using JSON Server.

## Features

- Register with real-time validation (red and green borders)
- Username uniqueness check before creating an account
- Login with email and password, with error messages for invalid credentials
- Protected `/dashboard` route that blocks users who are not logged in
- Dashboard that fetches and shows the user profile
- Logout button that clears the saved login
- Stays logged in after a page refresh
- Show / hide password toggle
- "Remember me" checkbox
- Loading states while data is being fetched
- Mobile responsive design with Tailwind CSS

## Tech Stack

- React (Vite)
- React Router DOM
- Context API
- Axios
- JSON Server
- Tailwind CSS

## Pages

| Route        | Description                                     |
| ------------ | ----------------------------------------------- |
| `/`          | Redirects to the dashboard or to the login page |
| `/login`     | Login form                                      |
| `/register`  | Register form                                   |
| `/dashboard` | Protected user profile (login required)         |

## Folder Structure

```
src/
├── contexts/
│   └── AuthContext.jsx      # auth state and functions
├── components/
│   └── ProtectedRoute.jsx   # blocks pages when not logged in
├── services/
│   └── authApi.js           # all Axios API calls
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   └── DashboardPage.jsx
├── utils/
│   └── validation.js        # form validation rules
├── App.jsx                  # router setup
└── db.json                  # JSON Server database
```

## How Authentication Works

1. **Login:** the user's `id` is saved in local storage when "Remember me" is selected, or in session storage otherwise.
2. **Protected pages:** the app checks for a saved user `id` in either storage.
3. **Refresh:** the app reads the saved `id` and fetches the profile again.
4. **Logout:** the `id` is removed from both storages and the user returns to login.

## Validation Rules

**Register**

- Username: required, 3 to 20 characters, must be unique
- Email: required, valid format (regex)
- Password: required, at least 6 characters
- Full name: required, at least 2 characters

**Login**

- Email: required, valid format (regex)
- Password: required

## API Endpoints

| Method | Endpoint                 | Purpose                    |
| ------ | ------------------------ | -------------------------- |
| POST   | `/users`                 | Register a new user        |
| GET    | `/users?email=<email>`   | Login (find user by email) |
| GET    | `/users/:id`             | Get user profile           |
| GET    | `/users?username=<name>` | Check duplicate username   |

## Getting Started

### 1. Clone the project

```sh
git clone https://github.com/nafih-kc/Authentication-system.git
cd Authentication-system
```

### 2. Install packages

```sh
npm install
```

### 3. Run the project

```sh
npm run dev
```

This starts the React app and JSON Server together.

- App: http://localhost:5173
- API: http://localhost:3001

## Demo User

```
Email: john@example.com
Password: password123
```

## User Schema

```json
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
  "createdAt": "2026-02-17T10:00:00Z"
}
```

## Note

Passwords are stored as plain text because JSON Server is only a fake backend for learning. A real project should hash passwords on a secure server.
