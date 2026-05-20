import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/settings');
  };

  return (
    <div className="flex flex-col h-full w-full p-5 bg-white justify-start pt-10">
      <div className="w-full text-left mb-8">
        <h1 className="text-[26px] font-extrabold text-[#1D2939] leading-tight tracking-tight max-w-[280px]">
          Signin to your PopX account
        </h1>
        <p className="text-[15px] text-[#5c6470] mt-2.5 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
        </p>
      </div>

      <form onSubmit={handleLogin} className="w-full flex flex-col">
        <div className="relative w-full mb-6">
          <label className="absolute left-[14px] -top-[10px] px-1.5 text-[12px] font-medium text-[#6B38FB] bg-white transition-all select-none z-10">
            Email Address<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            required
            className="w-full text-[14px] text-[#1d2939] px-4 py-3.5 bg-[#f9fafb] border border-[#e4e4e7] rounded-lg focus:bg-white focus:outline-none focus:border-[#6B38FB] focus:ring-1 focus:ring-[#6B38FB] transition-all duration-200"
          />
        </div>

        <div className="relative w-full mb-6">
          <label className="absolute left-[14px] -top-[10px] px-1.5 text-[12px] font-medium text-[#6B38FB] bg-white transition-all select-none z-10">
            Password<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
            className="w-full text-[14px] text-[#1d2939] px-4 py-3.5 bg-[#f9fafb] border border-[#e4e4e7] rounded-lg focus:bg-white focus:outline-none focus:border-[#6B38FB] focus:ring-1 focus:ring-[#6B38FB] transition-all duration-200"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 text-[15px] font-semibold rounded-lg bg-[#CBCBCB] text-white hover:bg-[#b5b5b5] cursor-pointer transition-all duration-200 text-center block mt-2"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
