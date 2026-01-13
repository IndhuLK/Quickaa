import React from "react";
import forgetpassword from "../../assets/images/forgetpassword.png";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";

const ForgetPassword = () => {

      const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/reset-password");
  };

  return (
    <div className="flex items-center justify-center bg-[rgba(243,218,218,1)] px-8 w-screen h-screen gap-25">

      {/* Left Container */}
      <div className="flex flex-col items-center justify-center text-center ">
        <img
          src={forgetpassword}
          alt="Forget Password"
          className="w-[612px] h-[408px]"
        />

        <p className="text-black-500   ">
          Enter your registered email address to <br />
          receive a password reset link.
        </p>
      </div>

    {/* Right Container */}
<div className="flex flex-col w-140 h-[600px] bg-white rounded-t-2xl rounded-b-none shadow-md p-10">

  <h1 className="text-blue-700 text-xl font-semibold text-start mt-15">
    Forget Password ?
  </h1>

  <form onSubmit={handleSubmit} className="mt-6 space-y-4">

    <div className="flex items-center gap-2 mb-1 mt-0">
      <Mail className="w-4 h-4 text-pink-500" />
      <p className="text-sm text-gray-600">Email Id</p>
    </div>

    <input
      type="email"
      placeholder="Enter your admin email"
      className="border border-gray-300 rounded-lg px-4 py-2 w-full h-15 focus:outline-none"
    />

    <a href="" className="block text-blue-500 text-sm text-right mt-5">
      Need help?
    </a>

    <button
      type="submit"
      className="w-full bg-red-500 text-white rounded-full py-2 mt-15 hover:bg-red-600"
    >
      Send Reset Link
    </button>

  </form>

  {/* 👇 PUSHED TO BOTTOM */}
  <div className="mt-auto space-y-2">
    <a href="./" className="text-blue-500 block text-center">
      Back to Login
    </a>

    <p className="text-xs text-center text-black-400">
      Authorized personnel only
    </p>
  </div>

</div>

    </div>
  );
};

export default ForgetPassword;
