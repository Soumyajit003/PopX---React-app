import React from 'react';
import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full w-full p-5 bg-white justify-between pt-12 pb-6">
      <div className="flex-1" />

      <div className="w-full flex flex-col mb-8 text-left">
        <h1 className="text-[26px] font-extrabold text-[#1D2939] leading-tight tracking-tight">
          Welcome to PopX
        </h1>
        <p className="text-[15px] text-[#5c6470] mt-2.5 leading-relaxed max-w-[270px]">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
        </p>
      </div>

      <div className="w-full flex flex-col gap-2.5">
        <button
          onClick={() => navigate('/register')}
          className="w-full py-3.5 text-[15px] font-semibold rounded-lg bg-[#6B38FB] text-white hover:bg-[#5926e0] active:scale-[0.99] transition-all duration-200 text-center cursor-pointer"
        >
          Create Account
        </button>
        <button
          onClick={() => navigate('/login')}
          className="w-full py-3.5 text-[15px] font-semibold rounded-lg bg-[#ECE5FF] text-[#1D2939] hover:bg-[#dfd4ff] active:scale-[0.99] transition-all duration-200 text-center cursor-pointer"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;
