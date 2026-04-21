import React, { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router";
import API from "../features/auth/authAPI";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Validate password length
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // Check if token exists
    if (!token) {
      setError("Invalid or expired reset link");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await API.post("/reset-password", {
        token,
        newPassword: password,
      });

      setSuccess(response.data.message);

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/auth/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="max-w-[500px] w-full p-5 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <p className="text-red-500 font-semibold mb-4">
            Invalid or expired reset link
          </p>
          <Link
            to="/auth/forgot-password"
            className="text-blue-500 font-semibold hover:underline"
          >
            Request a new reset link
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[500px] w-full p-5 bg-white rounded-lg shadow-md">
      {/* headings */}
      <div className="headings text-center mb-5">
        <h1 className="text-2xl font-semibold">Reset Password</h1>
        <p className="text-gray-500 text-sm mt-2">
          Enter your new password below
        </p>
      </div>

      {/* forms */}
      <div className="forms">
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 w-full focus:border-green-500 focus:outline-none border-[1.12px] rounded-md"
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="p-3 w-full focus:border-green-500 focus:outline-none border-[1.12px] rounded-md"
            required
          />

          <div className="btn w-full flex items-center justify-center">
            <button
              type="submit"
              disabled={loading}
              className={`text-white w-32 h-10 rounded-md font-semibold ${
                loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
              }`}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </div>

          {/* messages */}
          <div className="messages">
            {error && (
              <p className="text-red-500 text-center text-sm">{error}</p>
            )}
            {success && (
              <p className="text-green-500 text-center text-sm">
                {success}. Redirecting to login...
              </p>
            )}
          </div>

          {/* back to login */}
          <div className="text-center">
            <Link
              to="/auth/login"
              className="text-blue-500 font-semibold hover:underline text-sm"
            >
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
