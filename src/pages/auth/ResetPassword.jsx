import React from "react";
import forgetpassword from "../../assets/images/forgetpassword.png";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {

   const navigate = useNavigate();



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
      <div className="flex flex-col justify-between w-140 h-150 bg-white rounded-t-2xl rounded-b-none
 shadow-md p-10">

        <h1 className="text-blue-700 text-xl font-semibold text-start mt-15">
          Forget Password ?
        </h1>

        <div className=" ">
          <h2 className="font-semibold text-ms">Check your email</h2>
        <p className="text-gray-500 text-xs">A password reset link has been sent to your registered email address <br /> the link will expire in 15 minutes.</p>

        </div>
        

         
          <button
            type=""
           onClick={() => navigate("/")}
            className="w-full bg-red-500 text-white rounded-full py-2 mt-15 hover:bg-red-600 focus:outline-none focus:ring-red-300"
          >
            Back to Login
          </button>

      

        

          <p className="text-xs text-center text-black-400  mt-10  ">
            Authorized personnel only
          </p>
        

      </div>
    </div>
  );
};

export default ResetPassword;
