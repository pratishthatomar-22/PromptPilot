import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { loginUser } from "../../api/authApi";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        const trimmedEmail = email.trim();

        if (!trimmedEmail || !password) {
            setError("Please fill in all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

        if (!emailRegex.test(trimmedEmail)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        try {
            setLoading(true);

            const response = await loginUser({
                email: trimmedEmail.toLowerCase(),
                password
            });

            // Save authentication details
            localStorage.setItem("token", response.token);
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("user", JSON.stringify(response.user));

            // Redirect after successful login
            navigate("/", { replace: true });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen bg-[#0F0E17] flex items-center justify-center px-5 py-10 sm:px-6 overflow-hidden">

            {/* Background Effects */}
            <div className="absolute top-[-120px] left-[-100px] w-80 h-80 bg-violet-600/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-120px] right-[-100px] w-80 h-80 bg-purple-500/10 rounded-full blur-[100px]"></div>

            <div className="relative w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center mb-2">
                        <div className="p-2.5">
                            <Sparkles className="text-violet-400" size={27} />
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight cursor-default text-white select-none">
                            PromptPilot
                        </h1>
                    </div>

                    <p className="text-gray-400 text-sm sm:text-base cursor-default select-none">
                        Welcome back! Sign in to continue.
                    </p>
                </div>

                {/* Login Card */}
                <div className="bg-[#1A1B29] border border-white/10 rounded-2xl p-3 sm:p-5 shadow-2xl shadow-black/30">

                    <form onSubmit={handleLogin} className="space-y-6">

                        {/* Email */}
                        <div className="space-y-2">
                            <label className="block text-gray-200 text-sm font-medium select-none">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setError("");
                                }}
                                required
                                autoComplete="email"
                                className="w-full h-10 bg-[#12111D] border border-gray-700 rounded-xl px-4 text-sm text-white outline-none transition-all duration-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                            />
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center gap-2">
                                <label className="text-gray-200 text-sm font-medium select-none">
                                    Password
                                </label>

                                <Link
                                    to="/forgot-password"
                                    className="text-violet-400 text-sm select-none hover:text-violet-300 transition-colors"
                                >
                                    Forgot Password?
                                </Link>
                            </div>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setError("");

                                        if (!e.target.value) {
                                            setShowPassword(false);
                                        }
                                    }}
                                    required
                                    autoComplete="current-password"
                                    className="w-full h-10 bg-[#12111D] border border-gray-700 rounded-xl px-4 pr-12 text-sm text-white placeholder:text-gray-500 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                                />

                                {password && (
                                    <button
                                        type="button"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <p className="text-red-400 text-sm break-words">
                                {error}
                            </p>
                        )}

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 bg-violet-600 hover:bg-violet-700 active:bg-violet-800 active:scale-[0.99] text-white font-semibold rounded-xl transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-[#1B1A29] disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {/* Register Link */}
                    <div className="mt-7 pt-6 border-t border-white/10">
                        <p className="text-gray-400 text-sm text-center cursor-default select-none">
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                className="text-violet-400 hover:text-violet-300 font-semibold transition-colors cursor-pointer select-none"
                            >
                                Sign Up
                            </Link>
                        </p>
                    </div>

                </div>

                {/* Footer */}
                <p className="text-gray-500 text-xs text-center mt-7 cursor-default select-none">
                    © 2026 PromptPilot. All rights reserved.
                </p>

            </div>
        </div>
    );
};

export default Login;
