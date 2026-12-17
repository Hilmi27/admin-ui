import Card from "../Elements/Card";
import Icon from "../Elements/Icon";
import DotsMobileStepper from "../Elements/DotsMobileStepper";
import { Link } from "react-router-dom";

export default function CardBalance({ data = [] }) {
  const slides = data.map((item) => (
    <div key={item.id} className="p-2">
      <div className="flex justify-between">
        <div className="text-2xl font-bold">
          ${Number(item.balance).toLocaleString("en-US")}
        </div>

        <Link to="/balance">All account</Link>
      </div>

      <div className="my-4 border-b border-gray-05" />

      <div className="flex justify-between rounded-md bg-primary p-4 text-white">
        <div>
          Account Type
          <br />
          <span className="text-xl font-bold">{item.accountType}</span>
          <br />
          {item.accountNumber}
        </div>

        <div className="flex flex-col justify-between">
          <div className="ms-auto">{item.logo}</div>

          <div className="flex items-center">
            <span className="me-2 text-xl font-bold">
              ${Number(item.balance).toLocaleString("en-US")}
            </span>
            <div className="rounded-full bg-white text-primary">
              <Icon.ArrowUpRight size={18} />
            </div>
          </div>
        </div>
      </div>
    </div>
  ));

  return (
    <Card title="Total Balance" desc={<DotsMobileStepper data={slides} />} />
  );
}
