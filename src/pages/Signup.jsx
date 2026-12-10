import { useState } from "react";
import Input1 from "../components/Input1";
import { useNavigate } from "react-router-dom";
import Splash from "../components/SplashScreen";
import AuthLayout from "../components/AuthLayout";
import { setStoredAuth } from "../utils/auth";

export default function Signup(){
    const [showsplash, setShowSplash] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignUp = async (name, email, password) => {
        setLoading(true);
        setError("");
        
        try {
            const response = await fetch('https://trackmyspendapi-tl4h.onrender.com/user/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (response.ok) {
                // Store session auth in sessionStorage
                setStoredAuth({
                    token: data.token,
                    email: data.user?.email || email,
                    name: data.user?.name || name,
                });
                navigate('/dashboard');
            } else {
                // Handle different error cases
                if (response.status === 409) {
                    setError(data.message || 'Email already taken.');
                } else if (response.status === 404) {
                    setError(data.message || 'Invalid input format.');
                } else {
                    setError(data.message || 'Sign-up failed');
                }
            }
        } catch (error) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    if(showsplash) return <Splash/>
    
    return (
        <AuthLayout
            title="Create Account"
            subtitle="Start tracking your income, expenses, and budgets"
            error={error}
            mode="signup"
        >
            <Input1 onGetStarted={handleSignUp} loading={loading}/>
        </AuthLayout>
    )
}