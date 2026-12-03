import React from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";

function MainLayout(props) {
  const { children } = props;

  const menuItems = [
    { icon: "O", label: "Overview" },
    { icon: "B", label: "Balances" },
    { icon: "T", label: "Transactions" },
  ];

  return (
    <div className="flex h-screen min-h-0">
      <aside className="flex w-28 flex-col justify-between bg-defaultBlack px-4 py-6 text-special-bg2 sm:w-64 sm:px-7 sm:py-12">
        <div>
          <div className="mb-10">
            <Logo variant="secondary" />
          </div>

          <nav>
            {menuItems.map((item) => (
              <div
                key={item.label}
                className="flex rounded-md px-4 py-3 hover:bg-special-bg3 hover:text-white">
                <div className="mx-auto sm:mx-0">{item.icon}</div>
                <div className="ms-3 hidden sm:block">{item.label}</div>
              </div>
            ))}
          </nav>
        </div>

        <div>
          <div className="flex rounded-md bg-special-bg3 px-4 py-3 text-white">
            <div className="mx-auto sm:mx-0">L</div>
            <div className="ms-3 hidden sm:block">Logout</div>
          </div>

          <div className="my-10 border border-b-special-bg" />

          <div className="flex items-center justify-between">
            <div>Avatar</div>

            <div className="hidden sm:block">
              Username
              <br />
              View Profile
            </div>

            <div className="hidden sm:block">icon</div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col bg-special-mainBg">
        <header className="flex shrink-0 items-center justify-between border border-b border-gray-05 px-6 py-7">
          <div className="flex items-center">
            <div className="me-6 text-2xl font-bold">Username</div>
            <div className="hidden text-gray-03 sm:block">May 19, 2023</div>
          </div>

          <div className="flex items-center">
            <div className="me-10">icon</div>

            <div className="w-32 sm:w-48">
              <Input
                type="search"
                placeholder="Search here"
                backgroundColor="bg-white"
                border="border-white"
              />
            </div>
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-auto px-6 py-4">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
