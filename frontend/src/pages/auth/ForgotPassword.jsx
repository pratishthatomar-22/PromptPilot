
import { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowLeft, Mail } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Demo loading state
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0b0b12] flex items-center justify-center px-4 py-8 sm:py-10">

      <div className="w-full max-w-md bg-[#15151f] border border-gray-800 rounded-2xl p-5 sm:p-8">

        {/* Heading */}
        <div className="text-center mb-6 sm:mb-7 select-none">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-violet-500/10 flex items-center justify-center mx-auto mb-4">
            <Mail className="text-violet-400" size={24} />
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-white select-none">
            Forgot Password?
          </h2>

          <p className="text-gray-400 text-xs sm:text-sm mt-2">
            Enter your email address and we'll help you reset your password.
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-2 text-center mb-2 select-none">
            <p className="text-green-400 font-medium text-sm sm:text-base">
              Reset link request submitted!
            </p>

            <p className="text-gray-400 text-xs sm:text-sm mt-2">
              If an account exists for this email, you will receive reset instructions.
            </p>
          </div>
        )}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

            {/* Email */}
            <div>
              <label className="text-sm text-gray-300 block mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                setSuccess(false);

                }}
                required
                autoComplete="email"
                disabled={loading}
                className="w-full bg-[#0b0b12] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500 disabled:opacity-60"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-400 text-sm break-words">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white py-3 rounded-lg font-medium transition select-none"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        

        {/* Back to Login */}
        <Link
          to="/login"
          className="flex items-center justify-center gap-2 text-gray-400 hover:text-violet-400 text-xs sm:text-sm mt-6 sm:mt-7 select-none"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>

      </div>
    </div>
  );
};

export default ForgotPassword;
