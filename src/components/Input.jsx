import { useState } from "react";
import { HiMail } from "react-icons/hi";
import EmailInput from "./EmailInput";
import { PasswordInput } from "./PasswordInput";
import { Link } from "react-router-dom";
import { Button } from "./Button";

export default function Input({getstarted, loading}) {
      const [password, setPassword] = useState("");
      const [email, setEmail] = useState("");
      const [formError, setFormError] = useState("");

      const handleSignIn = () => {
        if (!email.trim()) {
          setFormError("Please enter your email address.");
          return;
        }
        if (!password) {
          setFormError("Please enter your password.");
          return;
        }
        setFormError("");
        getstarted(email.trim(), password);
      };

  return (
    <div className="w-full flex flex-col justify-center items-center">
      <EmailInput email={email} setEmail={setEmail}/>
      <PasswordInput password={password} setPassword={setPassword}/>
      {formError && (
        <div className="w-full mb-3 p-2.5 text-sm bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {formError}
        </div>
      )}
      <div className="pt-1 pb-4 text-sm font-sans text-gray-600 dark:text-gray-300">Not Registered yet? <Link to="/signup" className="text-customBlue hover:underline font-medium">Sign up</Link> </div>
      <Button label={loading ? "Signing in..." : "Signin"} trynow={handleSignIn} disabled={loading}/>
    </div>
  );
}
