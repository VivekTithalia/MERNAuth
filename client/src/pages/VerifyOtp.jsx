import { useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import API from "../features/auth/authAPI";

const VerifyOtp = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const [otpArray, setOtpArray] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // handle change
  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return; // only digits

    const newOtp = [...otpArray];
    newOtp[index] = value;
    setOtpArray(newOtp);

    // move to next input
    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  // handle backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otpArray[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const otp = otpArray.join("");

    try {
      setLoading(true);
      setError("");

      const res = await API.post("/verify-otp", {
        email,
        otp,
      });

      alert(res.data.message);
      navigate("/auth/login");
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  if (!email) {
    return <p>No email found. Please register again.</p>;
  }

  return (
    <div className="max-w-[400px] mx-auto p-6 bg-white shadow rounded text-center">
      <h2 className="text-xl font-semibold mb-2">Verify your OTP</h2>
      <p className="text-gray-500 mb-4">Enter 6-digit OTP sent to your email</p>

      <form onSubmit={handleSubmit}>
        {/* OTP boxes */}
        <div className="flex justify-center gap-2 mb-4">
          {otpArray.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              ref={(el) => (inputsRef.current[index] = el)}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-10 h-12 text-center border rounded text-lg focus:outline-none focus:border-blue-500"
            />
          ))}
        </div>

        <button
          disabled={loading}
          className={`w-full text-white p-2 rounded ${
            loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        {error && <p className="text-red-500 mt-3">{error}</p>}
      </form>
    </div>
  );
};

export default VerifyOtp;
