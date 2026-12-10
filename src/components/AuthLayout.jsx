import { useNavigate } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";
import logo from "../assets/budgeting.gif";
import ThemeToggle from "./Themetoggle";
import { getStoredToken } from "../utils/auth";

export default function AuthLayout({ title, subtitle, error, mode = "signin", children }) {
  const navigate = useNavigate();
  const isSignedIn = Boolean(getStoredToken());

  return (
    <div className="min-h-screen flex flex-col bg-customLightGray dark:bg-customDarkBlue text-customIndigoDark dark:text-custom1Blue overflow-x-hidden relative transition-colors">
      {/* Background orbs matching Landing page */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-customBlue/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-customTealLight/20 rounded-full blur-3xl" />
      </div>

      {/* Navbar matching Navbar1 */}
      <nav className="sticky top-0 z-50 bg-customLightGray/80 dark:bg-customDarkBlue/80 backdrop-blur-md border-b border-customLavender dark:border-custom1Blue">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center space-x-3 focus:outline-none"
          >
            <img src={logo} className="w-10 h-10" alt="TrackMySpend Logo" />
            <span className="text-2xl font-bold text-customBlue">TrackMySpend</span>
          </button>

          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => navigate(isSignedIn ? "/dashboard" : "/")}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-customIndigoDark dark:text-custom1Blue hover:text-customBlue transition-colors"
            >
              <HiArrowLeft className="w-4 h-4" />
              <span>{isSignedIn ? "Dashboard" : "Home"}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate(mode === "signin" ? "/signup" : "/signin")}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-customBlue text-white hover:opacity-90 transition-opacity"
            >
              {mode === "signin" ? "Sign Up" : "Sign In"}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Centered Auth Card */}
      <div className="relative z-10 flex-1 flex justify-center items-center px-4 py-6">
        <div className="w-full max-w-md flex flex-col items-center bg-white dark:bg-customBlack p-6 sm:p-7 rounded-2xl shadow-lg border border-customLavender dark:border-custom1Blue">
          <h1 className="text-2xl font-bold text-center text-customIndigoDark dark:text-customLavender">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-customIndigoDark/70 dark:text-custom1Blue/70 mt-1 mb-4 text-center">
              {subtitle}
            </p>
          )}
          <div className="h-px bg-customLavender/40 dark:bg-custom1Blue/30 w-full mb-4" />

          {error && (
            <div className="w-full mb-4 p-3 text-sm bg-red-100 border border-red-400 text-red-700 rounded-lg break-words">
              {error}
            </div>
          )}

          {children}
        </div>
      </div>
    </div>
  );
}
