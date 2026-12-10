import { useState } from "react";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";
import Splash from "../components/SplashScreen";
import AuthLayout from "../components/AuthLayout";
import { setStoredAuth } from "../utils/auth";

export default function Signin(){
     const [showSplash, setShowSplash] = useState(false);
     const [error, setError] = useState("");
     const [loading, setLoading] = useState(false);
     const navigate = useNavigate();

     const handleSignIn = async (email, password) => {
        setLoading(true);
        setError("");
        
        try {
            const response = await fetch('https://trackmyspendapi-tl4h.onrender.com/user/signin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                // Store session auth in sessionStorage
                setStoredAuth({
                    token: data.token,
                    email: data.user?.email || email,
                    name: data.user?.name,
                });
                navigate('/dashboard');
            } else {
                // Handle different error cases
                if (response.status === 404) {
                    setError(data.message || 'User not found. Please sign up first.');
                } else if (response.status === 403) {
                    setError(data.message || 'Invalid credentials.');
                } else {
                    setError(data.message || 'Sign-in failed');
                }
            }
        } catch (error) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
     }

     if(showSplash){
        return <Splash/>
     }

    return (
        <AuthLayout
            title="Sign In"
            subtitle="Sign in to view your dashboard and track expenses"
            error={error}
            mode="signin"
        >
            <Input getstarted={handleSignIn} loading={loading}/>
        </AuthLayout>
    )
}