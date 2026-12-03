import React from "react";
import TemplateMain from "../templates/TemplateMain";
import AtomCard from "../atoms/AtomCard";

const PageDashboard = () => {
  return (
    <TemplateMain>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:grid-rows-3">
        <AtomCard className="bg-white sm:col-span-4 sm:row-span-2">
          Dashboard 1
        </AtomCard>

        <AtomCard className="bg-white sm:col-span-4">Dashboard 2</AtomCard>

        <AtomCard className="bg-white sm:col-span-4">Dashboard 3</AtomCard>

        <AtomCard className="bg-white sm:col-span-8">Dashboard 4</AtomCard>
      </div>
    </TemplateMain>
  );
};

export default PageDashboard;
