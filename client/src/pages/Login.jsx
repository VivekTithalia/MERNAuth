import React from "react";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { useDispatch } from "react-redux";
import API from "../features/auth/authAPI";
import { authSuccess } from "../features/auth/authSlice";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await API.post("/login", data);

      setSuccess(response.data.message);

      // 🔥 Set user in Redux
      dispatch(authSuccess(response.data.user));

      // redirect after 2 seconds
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="child-div max-w-[500px] w-full p-5 bg-white rounded-lg shadow-md">
        {/* headings */}
        <div className="headings text-center mb-5">
          <h1 className=" text-2xl font-semibold">Login Page</h1>
        </div>
        {/* forms */}
        <div className="forms">
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              className="p-3 w-full focus:border-green-500 focus:outline-none border-[1.12px] rounded-md"
            />
            <input
              type="password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
              className="p-3 w-full focus:border-green-500 focus:outline-none border-[1.12px] rounded-md"
              placeholder="Password"
            />
            <div className="forgetpasswordlink">
              <Link
                to="/auth/forgot-password"
                className="text-blue-500 font-semibold"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="btn w-full flex items-center justify-center">
              <button
                disabled={loading}
                className={`text-white w-28 h-9 rounded-md ${
                  loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>
            <div className="showerrormessage">
              {error && <p className="text-red-500 mt-3">{error}</p>}
              {success && <p className="text-green-500 mt-3">{success}</p>}
            </div>
            {/* lastlink */}
            <div className="lastlink flex items-center justify-center ">
              <p>Don't have an account?</p>
              <Link to="/auth/register" className="text-blue-500 font-semibold">
                Register
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
