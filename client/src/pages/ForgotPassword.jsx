import React, { useState } from "react";
import { Link } from "react-router";
import API from "../features/auth/authAPI";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await API.post("/forgot-password", { email });

      setSuccess(response.data.message);
      setEmail("");

      // Show success message for 3 seconds
      setTimeout(() => {
        setSuccess("");
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[500px] w-full p-5 bg-white rounded-lg shadow-md">
      {/* headings */}
      <div className="headings text-center mb-5">
        <h1 className="text-2xl font-semibold">Forgot Password</h1>
        <p className="text-gray-500 text-sm mt-2">
          Enter your email and we'll send you a link to reset your password
        </p>
      </div>

      {/* forms */}
      <div className="forms">
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </div>

          {/* messages */}
          <div className="messages">
            {error && <p className="text-red-500 text-center">{error}</p>}
            {success && <p className="text-green-500 text-center">{success}</p>}
          </div>

          {/* back to login */}
          <div className="text-center">
            <p>Remember your password?</p>
            <Link
              to="/auth/login"
              className="text-blue-500 font-semibold hover:underline"
            >
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
