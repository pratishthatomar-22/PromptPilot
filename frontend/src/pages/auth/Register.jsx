import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { registerUser } from "../../api/authApi";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await registerUser({
        name: trimmedName,
        email: trimmedEmail,
        password
      });

      setSuccess(response.message || "Registration successful! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#11111B] flex items-center justify-center px-4 py-8 sm:py-10">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-6 sm:mb-8 select-none">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="text-violet-400" size={28} />

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              PromptPilot
            </h1>
          </div>
        </div>

        {/* Register Card */}
        <div className="bg-[#1E1E2E] border border-gray-800 rounded-2xl p-5 sm:p-8 shadow-xl">

          <h2 className="text-white text-xl sm:text-2xl font-semibold mb-3 select-none">
            Create an account
          </h2>

          <form onSubmit={handleRegister} className="space-y-4 sm:space-y-5">

            {/* Name */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                  setSuccess("");
                }}
                placeholder="Enter your full name"
                required
                autoComplete="name"
                className="w-full bg-[#151522] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                  setSuccess("");
                }}
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="w-full bg-[#151522] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  placeholder="Create a password"
                  required
                  autoComplete="new-password"
                  className="w-full bg-[#151522] border border-gray-700 rounded-lg px-4 py-3 pr-12 text-white outline-none focus:border-violet-500"
                />

                {password && (
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                )}
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError("");
                  setSuccess("");
                }}
                placeholder="Confirm your password"
                required
                autoComplete="new-password"
                className="w-full bg-[#151522] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-400 text-sm break-words">
                {error}
              </p>
            )}

            {/* Success */}
            {success && (
              <p className="text-green-400 text-sm break-words">
                {success}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !!success}
              className="w-full h-12 bg-violet-600 hover:bg-violet-700 active:bg-violet-800 active:scale-[0.99] text-white font-semibold rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-[#1B1A29]"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <p className="text-gray-400 text-xs sm:text-sm text-center mt-6 sm:mt-7 select-none">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-violet-400 hover:text-violet-300 font-medium select-none"
            >
              Login
            </Link>
          </p>
        </div>

        <p className="text-gray-500 text-xs text-center mt-5 sm:mt-6 select-none">
          © 2026 PromptPilot. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default Register;
