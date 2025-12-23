# Installation & Setup Guide

This guide provides step-by-step instructions to set up the **AI-Powered Project Management System** locally on your machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js**: Version 18.17 or higher (Recommended: Latest LTS)
- **npm**: Version 9.0 or higher (usually comes with Node.js)
- **Git**: For cloning the repository

## 🛠️ Step-by-Step Setup

### 1. Clone the Repository

Open your terminal or command prompt and run:

```bash
git clone https://github.com/sanjai-web/AI-Powered-Project-Management-System.git
cd AI-Powered-Project-Management-System
```

### 2. Install Dependencies

Install all required project dependencies using npm:

```bash
npm install
```

This will look up `package.json` and install libraries including:
- Next.js 15
- React 19
- Tailwind CSS 4
- shadcn/ui components
- Zustand (State Management)
- Framer Motion
- Recharts

### 3. Environment Configuration

Currently, this project is a **frontend-only demo** and uses mock data stored in memory.
- No `.env` file is required for the basic functionality.
- No database connection is needed.
- No API keys are required for the AI simulation.

### 4. Run the Development Server

Start the local development server:

```bash
npm run dev
```

You should see output similar to:
```
  ▲ Next.js 15.1.1
  - Local:        http://localhost:3000
  - Environments: .env
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser to verify the installation.

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
```

This command compiles the TypeScript code and optimizes assets. The build artifacts will be stored in the `.next` directory.

To preview the production build locally:

```bash
npm start
```

## 🧹 Code Quality Scripts

- **Linting**:
  ```bash
  npm run lint
  ```
  Checks for code quality and style issues using ESLint.

## ❓ Troubleshooting

### Common Issues

**1. "Hydration failed" or "Text content does not match server-rendered HTML"**
This usually happens if browser extensions interfere with the DOM or if there's a mismatch between server/client timezones.
- *Fix*: The project includes specific handling for this, but if it persists, try clearing your browser cache/localStorage or running in Incognito mode.

**2. "Maximum update depth exceeded"**
If you encounter this error on the dashboard:
- Ensure you are on the latest version of the code.
- This was a known issue with Zustand selectors that has been resolved using `useShallow`.

**3. Port 3000 is already in use**
If you see `Error: listen EADDRINUSE: address already in use`, run the app on a different port:
```bash
npm run dev -- -p 3001
```

## 📚 Project Structure

- `app/`: Contains the Next.js 15 App Router pages and layouts.
- `components/`: Reusable React components (shadcn/ui, custom feature components).
- `lib/`: Utility functions, type definitions (`types.ts`), mock data (`mock-data.ts`), and state management (`store.ts`).
- `public/`: Static assets like images and icons.

---

**Need Help?**
If you encounter any issues not listed here, please open an issue in the repository or check the console logs for detailed error messages.
