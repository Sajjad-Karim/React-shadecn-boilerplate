# React + Shadcn UI Boilerplate with Authentication

A production-ready React app with Redux Toolkit, React Router, and complete authentication system.

## 🚀 Features

- **React 18 + Vite** - Fast development
- **Redux Toolkit** - State management
- **React Router v6** - Route protection
- **Complete Auth System** - Login, register, session management, Google OAuth
- **Shadcn UI** - Modern components
- **Axios** - API calls with interceptors

## 🛠️ Quick Start

```bash
# Clone and install
git clone <your-repo-url>
cd react-shadcn-boilerplate
npm install

# Set up environment
echo "VITE_API_BASE_URL=your_api_url" > .env

# Start development
npm run dev
```

## 📁 Key Files

```
src/
├── components/
│   ├── AuthProvider.jsx    # Session management
│   └── AuthRedirect.jsx    # Route protection
├── pages/auth/             # Login, Register, ForgotPassword
├── redux/features/auth/    # Auth slice, actions, API
├── routes/route.jsx        # Router configuration
└── https/configs.js        # Axios setup
```
