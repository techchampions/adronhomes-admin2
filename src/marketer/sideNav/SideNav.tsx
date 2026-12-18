import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Icon1,
  Icon2,
  Icon3,
  Icon5,
  Icon6,
  Icon7,
  Icon8,
  Icon9,
} from "../../general/icon";
import { logout } from "../../components/Redux/Login/login_slice";
import { useDispatch } from "react-redux";

const navItems = [
  { label: "Dashboard", icon: Icon1, path: "/marketer" },
  { label: 'Customers', icon: Icon2, path: '/marketer-customer' },
  // { label: 'Notifications', icon: Icon8, path: '/notifications' },
  // { label: "Settings", icon: Icon9, path: "/marketer-settings" },
];

export default function SideBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) =>
    currentPath === path ||
    (path !== "/marketer" && currentPath.startsWith(path));

  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(logout());
    window.location.reload();
  };

  // Desktop Sidebar Component
  const DesktopSidebar = () => (
    <div className="hidden lg:block pl-4 md:pl-[20px] pt-12 md:pt-[52px] pr-[20px] bg-white max-h-screen w-[200px]">
      <img
        src="/andron.svg"
        alt="andron"
        className="mb-6 md:mb-[41px] max-w-[150px]"
      />

      <div className="space-y-[40px] lg:space-y-[32px]">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <div
              key={index}
              className="flex items-center space-x-2 md:space-x-[10px] cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigate(item.path)}
            >
              <div>
                <Icon isActive={active} />
              </div>
              <div
                className={`font-[325] text-sm md:text-[16px] leading-[1] tracking-[0] w-full md:w-[169px] ${
                  active ? "text-[#79B833]" : "text-[#767676]"
                }`}
              >
                {item.label}
              </div>
            </div>
          );
        })}

        {/* Logout Button */}
        <div
          className="flex items-center space-x-2 md:space-x-[10px] cursor-pointer hover:opacity-80 transition-opacity mt-10"
          onClick={handleLogout}
        >
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#767676]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </div>
          <div className="font-[325] text-sm md:text-[16px] leading-[1] tracking-[0] w-full md:w-[169px] text-[#767676]">
            Logout
          </div>
        </div>
      </div>
    </div>
  );

  // Mobile Sidebar Component
  const MobileSidebar = () => (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b border-gray-100 bg-white px-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-full focus:outline-none"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <span className="text-xl leading-none text-[#032147]">✕</span>
          ) : (
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-[#032147]"></span>
              <span className="block h-0.5 w-5 bg-[#032147]"></span>
              <span className="block h-0.5 w-5 bg-[#032147]"></span>
            </span>
          )}
        </button>
        <img src="/andron.svg" alt="Adron Homes" className="h-8 w-auto" />
        <span className="h-10 w-10" aria-hidden="true"></span>
      </header>

      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-x-0 bottom-0 top-14 z-40 bg-[#032147]/20 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          <div className="fixed bottom-0 left-0 top-14 z-[45] w-64 bg-white shadow-lg lg:hidden">
            <div className="h-full w-full overflow-y-auto px-4 pb-8 pt-6 pr-[20px]">
              <div className="space-y-[40px]">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  return (
                    <div
                      key={index}
                      className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => {
                        navigate(item.path);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <div>
                        <Icon isActive={active} />
                      </div>
                      <div
                        className={`font-[325] text-[16px] leading-[1] tracking-[0] w-full ${
                          active ? "text-[#79B833]" : "text-[#767676]"
                        }`}
                      >
                        {item.label}
                      </div>
                    </div>
                  );
                })}

                {/* Logout Button for Mobile */}
                <div
                  className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity mt-10"
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                >
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-[#767676]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                  </div>
                  <div className="font-[325] text-[16px] leading-[1] tracking-[0] w-full text-[#767676]">
                    Logout
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );

  return (
    <>
      <DesktopSidebar />
      <MobileSidebar />
    </>
  );
}
