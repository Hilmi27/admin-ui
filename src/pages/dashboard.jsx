import React from "react";
import MainLayout from "../components/Layouts/MainLayout";
import Card from "../components/Elements/Card";

const placeholderDesc =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, autem porro asperiores numquam sed veritatis debitis beatae amet laboriosam fuga pariatur sapiente suscipit culpa facere voluptatem. Repellat asperiores doloribus earum!";

function Dashboard() {
  return (
    <MainLayout>
      <div className="grid gap-6 sm:h-full sm:grid-cols-12 sm:grid-rows-3">
        <div className="sm:col-span-4">
          <Card title="Total Balance" desc={placeholderDesc} />
        </div>

        <div className="sm:col-span-4">
          <Card title="Goals" desc={placeholderDesc} />
        </div>

        <div className="sm:col-span-4">
          <Card title="Upcoming Bill" link="/bill" desc={placeholderDesc} />
        </div>

        <div className="sm:col-span-4 sm:row-span-2">
          <Card
            title="Recent Transactions"
            link="/transactions"
            desc={placeholderDesc}
          />
        </div>

        <div className="sm:col-span-8">
          <Card title="Statistics" desc={placeholderDesc} />
        </div>

        <div className="sm:col-span-8">
          <Card title="Expenses Breakdown" desc={placeholderDesc} />
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
