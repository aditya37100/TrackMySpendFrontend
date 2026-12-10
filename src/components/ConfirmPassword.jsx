import { useState } from "react";
import { HiEye, HiEyeOff } from "react-icons/hi";

export function ConfirmPasswordInput({ password, confirmPassword, setConfirmPassword }) {
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isMatch = confirmPassword === password && password !== "";

  // label color
  let labelcolor = "text-customIndigoDark dark:text-customLavender";
  if (confirmTouched && confirmPassword !== "" && !isMatch) {
    labelcolor = "text-red-500";
  }

  // input border color
  let inputBorder =
    "border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500";
  if (confirmTouched && confirmPassword !== "" && !isMatch) {
    inputBorder =
      "border-red-500 text-red-700 focus:ring-red-500 focus:border-red-500";
  }

  const showError = confirmTouched && confirmPassword !== "" && !isMatch;

  return (
    <div className="w-full flex flex-col mb-3">
      <div className={`text-sm font-medium pb-1.5 ${labelcolor}`}>Re-enter Password</div>
      <div className="relative flex items-center w-full">
        {/* Left Icon */}
        <span 
          className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 cursor-pointer"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
        </span>

        <input
          id="confirmPassword"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={confirmPassword || ""}
          onBlur={() => setConfirmTouched(true)}
          onInput={(e) => setConfirmPassword(e.target.value)}
          className={`font-segoe pl-10 pr-10 p-2.5 w-full text-sm rounded-lg shadow-sm border bg-white dark:bg-gray-800 dark:text-white dark:border-gray-600 ${inputBorder}`}
          required
        />

        
      </div>

      {showError && (
        <p className="mt-1 text-sm text-red-600">
          <span className="font-medium">Oops!</span> Passwords do not match.
        </p>
      )}
    </div>
  );
}
