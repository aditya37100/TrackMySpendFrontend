import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { getStoredToken } from "./utils/auth";
import { Component, lazy, useEffect, useState, Suspense } from "react";
import Splash from "./components/SplashScreen";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function lazyWithRetry(importer) {
  return lazy(async () => {
    const key = "tms_chunk_reloaded";
    try {
      const mod = await importer();
      sessionStorage.removeItem(key);
      return mod;
    } catch (err) {
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        window.location.reload();
        return new Promise(() => {});
      }
      throw err;
    }
  });
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("App render error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-customLightGray dark:bg-customDarkBlue text-customIndigoDark dark:text-custom1Blue p-6 text-center">
          <div className="bg-white dark:bg-customBlack border border-customLavender rounded-2xl p-8 max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              A new update may have been deployed or a page failed to load.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-customBlue text-white font-medium hover:opacity-90"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const Landing = lazyWithRetry(() => import("./pages/Landing"));
const Signin = lazyWithRetry(() => import("./pages/Signin"));
const Signup = lazyWithRetry(() => import("./pages/Signup"));
const Dashboard = lazyWithRetry(() => import("./pages/Dashboard"));
const Income = lazyWithRetry(() => import("./pages/Income"));
const Expense = lazyWithRetry(() => import("./pages/Expense"));
const Budget = lazyWithRetry(() => import("./pages/Budget"));
const Report = lazyWithRetry(() => import("./pages/Report"));
const RepAnalysis = lazyWithRetry(() => import("./pages/RepAnalysis"));
const OCRupload = lazyWithRetry(() => import("./pages/OCRupload"));

function ProtectedRoute({ children }) {
  return getStoredToken() ? children : <Navigate to="/signin" replace />;
}

function GuestRoute({ children }) {
  return getStoredToken() ? <Navigate to="/dashboard" replace /> : children;
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetch("https://trackmyspendapi-tl4h.onrender.com/").catch(() => {});

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => console.log("✅ Service Worker registered", reg))
        .catch((err) => console.error("❌ Service Worker registration failed", err));
    }
  }, []);

  if (showSplash) {
    return <Splash />;
  }

  return (
    <ErrorBoundary>
      <ToastContainer position="top-right" />
      <BrowserRouter>
        <Suspense fallback={<Splash />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signin" element={<GuestRoute><Signin /></GuestRoute>} />
            <Route path="/signup" element={<GuestRoute><Signup /></GuestRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/income" element={<ProtectedRoute><Income /></ProtectedRoute>} />
            <Route path="/expense" element={<ProtectedRoute><Expense /></ProtectedRoute>} />
            <Route path="/budget" element={<ProtectedRoute><Budget /></ProtectedRoute>} />
            <Route path="/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />
            <Route path="/repanalysis" element={<ProtectedRoute><RepAnalysis /></ProtectedRoute>} />
            <Route path="/upload" element={<ProtectedRoute><OCRupload /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
