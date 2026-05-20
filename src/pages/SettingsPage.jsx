import React from 'react';
import avatarImg from '../assets/avatar.png';

const SettingsPage = () => {
  return (
    <div className="flex flex-col h-full bg-[#f9fafb] overflow-hidden">
      <header className="w-full bg-white px-5 py-[18px] flex items-center border-b border-[#E4E4E7] shrink-0">
        <h1 className="text-[18px] font-semibold text-[#1D2939] leading-tight tracking-tight">
          Account Settings
        </h1>
      </header>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="w-full bg-[#f9fafb] p-5">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-[84px] h-[84px] rounded-full overflow-hidden border border-gray-100">
                  <img
                    src={avatarImg}
                    alt="Marry Doe"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute right-0 bottom-0 w-[24px] h-[24px] rounded-full bg-[#6B38FB] flex items-center justify-center border-2 border-white shadow-sm cursor-pointer hover:bg-[#5926e0] transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="white"
                    className="w-3.5 h-3.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex flex-col">
                <h2 className="text-[16px] font-bold text-[#1D2939] leading-tight">
                  Marry Doe
                </h2>
                <p className="text-[13px] text-[#4b5563] mt-1 font-medium">
                  Marry@Gmail.Com
                </p>
              </div>
            </div>

            <p className="text-[13px] text-[#5c6470] leading-[1.5] mt-[22px] text-left">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
            </p>

            <div className="border-t border-dashed border-[#dcdcdc] w-full mt-6"></div>
          </div>
        </div>

        <div className="flex-1 bg-[#f9fafb] flex flex-col justify-end pb-6 px-5">
          <div className="border-t border-dashed border-[#dcdcdc] w-full"></div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
