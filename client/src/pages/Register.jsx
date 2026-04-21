import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import API from "../features/auth/authAPI";

const Register = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await API.post("/register", data);

      setSuccess(response.data.message);

      // redirect after 2 seconds
      setTimeout(() => {
        navigate("/auth/verify", { state: { email: data.email } });
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[500px] w-full p-5 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-semibold text-center mb-5">Register Page</h1>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          className="p-3 border rounded-md"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          className="p-3 border rounded-md"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={data.password}
          onChange={(e) => setData({ ...data, password: e.target.value })}
          className="p-3 border rounded-md"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className={`text-white h-10 rounded-md ${
            loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? "Registering..." : "Register"}
        </button>

        {/* success message */}
        {success && <p className="text-green-500">{success}</p>}

        {/* error message */}
        {error && <p className="text-red-500">{error}</p>}

        <div className="text-center">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-blue-500">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
