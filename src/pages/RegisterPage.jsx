import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: 'Marry Doe',
    phone: 'Marry Doe',
    email: 'Marry Doe',
    password: 'Marry Doe',
    companyName: 'Marry Doe',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/settings');
  };

  return (
    <div className="flex flex-col h-full w-full p-5 bg-white justify-start pt-10 pb-24 relative overflow-y-auto">
      <div className="w-full text-left mb-8 shrink-0">
        <h1 className="text-[26px] font-extrabold text-[#1D2939] leading-tight tracking-tight max-w-[280px]">
          Create your PopX account
        </h1>
      </div>

      <form onSubmit={handleRegister} className="w-full flex flex-col flex-1">
        <div className="relative w-full mb-6">
          <label className="absolute left-[14px] -top-[10px] px-1.5 text-[12px] font-medium text-[#6B38FB] bg-white transition-all select-none z-10">
            Full Name<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full text-[14px] text-[#1d2939] px-4 py-3.5 bg-[#f9fafb] border border-[#e4e4e7] rounded-lg focus:bg-white focus:outline-none focus:border-[#6B38FB] focus:ring-1 focus:ring-[#6B38FB] transition-all duration-200"
          />
        </div>

        <div className="relative w-full mb-6">
          <label className="absolute left-[14px] -top-[10px] px-1.5 text-[12px] font-medium text-[#6B38FB] bg-white transition-all select-none z-10">
            Phone number<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full text-[14px] text-[#1d2939] px-4 py-3.5 bg-[#f9fafb] border border-[#e4e4e7] rounded-lg focus:bg-white focus:outline-none focus:border-[#6B38FB] focus:ring-1 focus:ring-[#6B38FB] transition-all duration-200"
          />
        </div>

        <div className="relative w-full mb-6">
          <label className="absolute left-[14px] -top-[10px] px-1.5 text-[12px] font-medium text-[#6B38FB] bg-white transition-all select-none z-10">
            Email address<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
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
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full text-[14px] text-[#1d2939] px-4 py-3.5 bg-[#f9fafb] border border-[#e4e4e7] rounded-lg focus:bg-white focus:outline-none focus:border-[#6B38FB] focus:ring-1 focus:ring-[#6B38FB] transition-all duration-200"
          />
        </div>

        <div className="relative w-full mb-6">
          <label className="absolute left-[14px] -top-[10px] px-1.5 text-[12px] font-medium text-[#6B38FB] bg-white transition-all select-none z-10">
            Company name
          </label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            className="w-full text-[14px] text-[#1d2939] px-4 py-3.5 bg-[#f9fafb] border border-[#e4e4e7] rounded-lg focus:bg-white focus:outline-none focus:border-[#6B38FB] focus:ring-1 focus:ring-[#6B38FB] transition-all duration-200"
          />
        </div>

        <div className="w-full text-left mt-2 mb-6 shrink-0">
          <p className="text-[13px] font-medium text-[#1d2939]">
            Are you an Agency?<span className="text-red-500 ml-0.5">*</span>
          </p>
          <div className="flex gap-6 mt-3">
            <label className="flex items-center gap-2 cursor-pointer text-[14px] text-[#1d2939] select-none font-medium">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === 'yes'}
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                formData.isAgency === 'yes' ? 'border-[#6B38FB]' : 'border-gray-300'
              }`}>
                {formData.isAgency === 'yes' && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6B38FB]"></span>
                )}
              </span>
              Yes
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-[14px] text-[#1d2939] select-none font-medium">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === 'no'}
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                formData.isAgency === 'no' ? 'border-[#6B38FB]' : 'border-gray-300'
              }`}>
                {formData.isAgency === 'no' && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6B38FB]"></span>
                )}
              </span>
              No
            </label>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100/50 z-30 shrink-0">
          <button
            type="submit"
            className="w-full py-3.5 text-[15px] font-semibold rounded-lg bg-[#6B38FB] text-white hover:bg-[#5926e0] cursor-pointer transition-all duration-200 text-center block"
          >
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
