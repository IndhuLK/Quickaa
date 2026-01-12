import React from "react";

const ResetPassword = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-100 px-4">
      <section className="w-full max-w-[420px] bg-white rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] p-8 text-center">

        <h2 className="text-xl font-semibold text-blue-600 mb-6">
          Forgot Password ?
        </h2>

        <img
          src="/assets/images/forgot-password.png"
          alt="Email Sent"
          className="w-[180px] mx-auto mb-6"
        />

        <h3 className="text-md font-semibold text-gray-800 mb-2">
          Check your email
        </h3>

        <p className="text-sm text-gray-500 mb-6">
          A password reset link has been sent to your registered email address.
          <br />
          The link will expire in 15 minutes.
        </p>

        <button className="w-full bg-red-500 text-white py-2 rounded-full font-semibold hover:bg-red-600 transition">
          Back To Login
        </button>

        <p className="text-xs text-gray-400 mt-6">
          Authorized personnel only
        </p>

      </section>
    </main>
  );
};

export default ResetPassword;
