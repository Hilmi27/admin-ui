import React, { useContext } from "react";
import { ThemeContext } from "../../context/themeContext";
import Logo from "../Elements/Logo";

function AuthLayout({ children }) {
  const { theme } = useContext(ThemeContext);
  return (
    <main
      className={`min-h-screen bg-special-mainBg flex justify-center items-center ${theme.name}`}>
      <div className="w-full max-w-sm">
        <Logo />
        {children}
      </div>
    </main>
  );
}

export default AuthLayout;
