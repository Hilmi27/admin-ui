import React from "react";

function Card(props) {
  const { title, link = false, desc } = props;

  return (
    <div className="flex h-full flex-col">
      <div className="mb-2 flex items-center justify-between text-gray-02">
        <div className="text-2xl">{title}</div>

        {link && <div className="text-xs">View All</div>}
      </div>

      <div className="flex-1 rounded-lg bg-white px-6 py-5 shadow-xl">
        {desc}
      </div>
    </div>
  );
}

export default Card;
