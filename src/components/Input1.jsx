import { useState } from "react";
import { HiMail } from "react-icons/hi";
import EmailInput from "./EmailInput";
import { PasswordInput } from "./PasswordInput";
import { Link } from "react-router-dom";
import { Button } from "./Button";
import { NameInput } from "./NameInput";
import { ConfirmPasswordInput } from "./ConfirmPassword";

export default function Input1({onGetStarted, loading}) {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [formError, setFormError] = useState("");

    const specialChars = /[!@#$%^&*(),.?":{}|<>]/;

    const handleSignUp = () => {
        if (!name.trim() || name.trim().length < 2) {
            setFormError("Name must be at least 2 characters.");
            return;
        }
        if (!email.trim() || !email.includes("@")) {
            setFormError("Please enter a valid email address.");
            return;
        }
        if (password.length < 5 || password.length > 50 || !specialChars.test(password)) {
            setFormError('Password must be 5-50 characters with at least one special character (!@#$%^&*(),.?":{}|<>).');
            return;
        }
        if (password !== confirmPassword) {
            setFormError("Passwords do not match.");
            return;
        }
        setFormError("");
        onGetStarted(name.trim(), email.trim(), password);
    };

  return (
    <div className="w-full flex flex-col justify-center items-center">
      <NameInput name={name} setName={setName}/>
      <EmailInput email={email} setEmail={setEmail}/>
      <PasswordInput password={password} setPassword={setPassword} />
      <ConfirmPasswordInput password={password} confirmPassword={confirmPassword} setConfirmPassword={setConfirmPassword} />

      {formError && (
        <div className="w-full mb-3 p-2.5 text-sm bg-red-100 border border-red-400 text-red-700 rounded-lg break-words">
          {formError}
        </div>
      )}
      <div className="pt-1 pb-4 text-sm font-sans text-gray-600 dark:text-gray-300">Already Registered? <Link to="/signin" className="text-customBlue hover:underline font-medium">Sign in</Link> </div>
      <Button label={loading ? "Signing up..." : "Signup"} trynow={handleSignUp} disabled={loading}/>
    </div>
  );
}
