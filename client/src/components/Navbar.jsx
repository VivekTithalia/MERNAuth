import React from "react";
import { Link, useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { logoutSuccess } from "../features/auth/authSlice";
import API from "../features/auth/authAPI";

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await API.post("/logout");
      dispatch(logoutSuccess());
      navigate("/auth/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      <header className=" p-4 bg-black text-white flex justify-between items-center ">
        <div className="left-div">Logo</div>
        <div className="center-div lg:block hidden">
          <ul className=" flex items-center gap-5">
            <li>Home</li>
            <li>About</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div className="right-end-div flex items-center gap-5">
          {isAuthenticated ? (
            <>
              <span className="text-white font-semibold">{user?.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white w-28 h-9 rounded-md hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login">
                <button className="bg-blue-500 text-white w-28 h-9 rounded-md hover:bg-blue-600">
                  Login
                </button>
              </Link>
              <Link to="/auth/register">
                <button className="bg-blue-500 text-white w-28 h-9 rounded-md hover:bg-blue-600">
                  Register
                </button>
              </Link>
            </>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;
