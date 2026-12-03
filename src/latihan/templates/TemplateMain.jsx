import React from "react";
import HomeIcon from "@mui/icons-material/Home";
import AtomIcon from "../atoms/AtomIcon";

const TemplateMain = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-16 shrink-0 bg-black text-white sm:w-56">
        <div className="px-2 py-4 text-center text-lg font-bold sm:text-3xl">
          FB
        </div>

        <nav className="space-y-2 px-2">
          <a
            href="#"
            className="flex items-center justify-center gap-3 rounded px-2 py-3 hover:bg-gray-800 sm:justify-start"
            aria-label="Home">
            <span className="flex h-8 w-8 items-center justify-center">
              <HomeIcon fontSize="small" />
            </span>
            <span className="hidden sm:inline">Home</span>
          </a>

          <a
            href="#"
            className="flex items-center justify-center gap-3 rounded px-2 py-3 hover:bg-gray-800 sm:justify-start"
            aria-label="Overview">
            <span className="flex h-8 w-8 items-center justify-center">
              <AtomIcon.Overview />
            </span>
            <span className="hidden sm:inline">Overview</span>
          </a>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
};

export default TemplateMain;
