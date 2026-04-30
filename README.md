# React Vite User Management Frontend

![React](https://img.shields.io/badge/React-19.1.0-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.3.2-646CFF?logo=vite&logoColor=white)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5.24.7-1677FF?logo=antdesign&logoColor=white)
![License](https://img.shields.io/badge/License-Private-lightgrey)

A clean React + TypeScript frontend for a Node.js Express REST API, focused on authentication and user management workflows. The app uses Ant Design for production-ready UI components, React Router for page navigation, Axios for API communication, and a lightweight Context provider for global authentication state.

---

## 🚀 Introduction

This project is the frontend layer of a fullstack user management application. It connects to a Node.js Express backend running on `http://localhost:8080` and provides a practical interface for:

- Signing in with username and password.
- Persisting the access token in `localStorage`.
- Restoring the logged-in account from the `/api/account` endpoint.
- Listing users in a structured data table.
- Creating, updating, and deleting users through REST APIs.

The codebase is intentionally small and readable, making it a strong portfolio project for demonstrating modern React fundamentals, API integration, route-based layouts, and UI composition with Ant Design.

---

## ✨ Features

- 🔐 **Authentication flow** with login form, API error notifications, token persistence, and automatic account loading.
- 🧭 **Route-based navigation** using React Router with a shared application layout.
- 👤 **User management dashboard** with an Ant Design table.
- ➕ **Create user modal** with controlled form submission and loading state.
- ✏️ **Update user modal** with pre-filled user data and validation rules.
- 🗑️ **Delete confirmation** using Ant Design `Popconfirm` to prevent accidental deletion.
- 📣 **User feedback** through Ant Design notifications and success messages.
- 🧱 **Global app state** managed with React Context for auth/user information.
- ⚡ **Fast development experience** powered by Vite and React SWC.
- 🧹 **Code quality tooling** with ESLint and TypeScript configuration.

---

## 🛠 Tech Stack

| Category | Technology | Purpose |
| --- | --- | --- |
| Frontend | React 19 | Component-based UI development |
| Language | TypeScript | Static typing and safer refactoring |
| Build Tool | Vite 6 | Fast dev server and optimized production build |
| UI Library | Ant Design 5 | Forms, tables, modals, menu, notifications, and layout primitives |
| Icons | Ant Design Icons | Navigation and action icons |
| Routing | React Router 7 | Browser routing and nested layout routes |
| HTTP Client | Axios | REST API requests |
| State Management | React Context + Hooks | Shared authentication and user session state |
| Tooling | ESLint | Code linting for TypeScript and React hooks |

---

## 📂 Project Structure

```text
fontend_nodejs/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── layout/
│   │   │   ├── app.footer.tsx
│   │   │   └── app.header.tsx
│   │   └── modal/
│   │       ├── create.user.modal.tsx
│   │       └── update.user.modal.tsx
│   ├── context/
│   │   └── app.provider.tsx
│   ├── pages/
│   │   ├── home.tsx
│   │   ├── login.tsx
│   │   └── user.tsx
│   ├── services/
│   │   └── api.ts
│   ├── styles/
│   │   └── global.css
│   ├── layout.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## ⚙️ Installation

### Prerequisites

- Node.js 18+ recommended
- npm
- A compatible Node.js Express backend running at `http://localhost:8080`

### Setup

```bash
git clone <repository-url>
cd fontend_nodejs
npm install
```

---

## ▶️ Usage

Start the development server:

```bash
npm run dev
```

Build the app for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

### Available Routes

| Route | Description |
| --- | --- |
| `/` | Home page with project exercise overview |
| `/login` | Login page for username/password authentication |
| `/users` | Authenticated user management page with CRUD actions |

---

## 🔌 API

The API client is defined in `src/services/api.ts`. All user-management requests use a Bearer token from `localStorage`.

| Method | Endpoint | Auth | Used For |
| --- | --- | --- | --- |
| `POST` | `/api/login` | No | Authenticate user and receive `access_token` |
| `GET` | `/api/account` | Yes | Restore current account information |
| `GET` | `/api/users` | Yes | Fetch all users |
| `POST` | `/api/users` | Yes | Create a new user |
| `PUT` | `/api/users/:id` | Yes | Update user profile fields |
| `DELETE` | `/api/users/:id` | Yes | Delete a user |

Base URL currently used by the frontend:

```ts
http://localhost:8080
```

Example authenticated request pattern:

```ts
axios.get("http://localhost:8080/api/users", {
  headers: { Authorization: `Bearer ${access_token}` },
});
```

---

## 🧱 Architecture

The application follows a simple page-service-component structure:

- **Entry point**: `src/main.tsx` creates the React root, configures routes, wraps the app with Ant Design's `App`, and registers the global `AppProvider`.
- **Layout layer**: `src/layout.tsx` loads the current account when an access token exists, renders the header/footer, and displays nested route content through `Outlet`.
- **Global state**: `src/context/app.provider.tsx` stores theme, username, and authentication metadata.
- **API layer**: `src/services/api.ts` centralizes Axios calls for login, account lookup, and user CRUD operations.
- **Pages**: `src/pages/login.tsx`, `src/pages/home.tsx`, and `src/pages/user.tsx` define route-level screens.
- **Reusable UI**: Modal and layout components live under `src/components`.

This separation keeps API communication out of UI components where possible and makes the user-management flow easier to maintain.

---

## 🧪 Future Improvements

- 🌱 Move the API base URL into an environment variable such as `VITE_API_BASE_URL`.
- 🛡️ Add protected-route handling so `/users` redirects unauthenticated users to `/login`.
- 🔄 Add token refresh or automatic logout when the backend returns `401 Unauthorized`.
- ✅ Add unit tests for API services and form behavior.
- 🧪 Add integration tests for login and CRUD workflows.
- 📄 Add pagination, search, and sorting support for large user lists.
- 🎨 Improve responsive styling for the login form and user table on mobile screens.
- 🧩 Introduce stronger TypeScript interfaces for backend response payloads.

---

## 👨‍💻 Author

**Tan Nghi**

- Fullstack learning project using React, TypeScript, Vite, Ant Design, Node.js, Express, and REST APIs.
- Built as part of the `NodeJS Pro - Tự Học từ số 0 (MVC, REST APIs, SQL/MongoDB)` practice series.
