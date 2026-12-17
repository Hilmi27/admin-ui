import Card from "../Elements/Card";
import Icon from "../Elements/Icon";
import CompositionExample from "../Elements/CompositionExample";

export default function CardGoal({ data }) {
  const targetAmount = Number(data?.targetAmount) || 0;
  const presentAmount = Number(data?.presentAmount) || 0;
  const chartValue =
    targetAmount > 0 ? (presentAmount / targetAmount) * 100 : 0;

  const monthLabel =
    data?.month && data?.year
      ? new Intl.DateTimeFormat("en-US", {
          month: "short",
          year: "numeric",
        }).format(new Date(data.year, data.month - 1, 1))
      : "Nov, 2023";

  return (
    <Card
      title="Goals"
      desc={
        <div className="p-2">
          <div className="flex items-center justify-between">
            <div className="flex">
              <span className="me-4 text-2xl font-bold">
                ${targetAmount.toLocaleString("en-US")}
              </span>

              <div className="box-border rounded-md bg-gray-05 p-2 text-gray-01">
                <Icon.Edit size={16} />
              </div>
            </div>

            <div>{monthLabel}</div>
          </div>

          <div className="my-4 border-b-2 border-gray-05" />

          <div className="flex justify-between">
            <div>
              <div className="mb-10 mt-3 flex text-gray-01">
                <Icon.Award />
                <div className="ms-2">
                  <div>Target Achieved</div>
                  <div className="text-xl font-bold text-black">
                    ${presentAmount.toLocaleString("en-US")}
                  </div>
                </div>
              </div>

              <div className="flex text-gray-01">
                <Icon.Target />
                <div className="ms-2">
                  <div>This Month Target</div>
                  <div className="text-xl font-bold text-black">
                    ${targetAmount.toLocaleString("en-US")}
                  </div>
                </div>
              </div>
            </div>

            <div className="ms-4 text-center">
              <CompositionExample data={chartValue} />

              <div className="flex justify-between">
                <span className="text-gray-03">$0</span>
                <span className="text-2xl font-bold">
                  {new Intl.NumberFormat("en-US", {
                    notation: "compact",
                    maximumFractionDigits: 0,
                  }).format(presentAmount)}
                </span>
                <span className="text-gray-03">
                  {new Intl.NumberFormat("en-US", {
                    notation: "compact",
                    maximumFractionDigits: 0,
                  }).format(targetAmount)}
                </span>
              </div>

              <div className="mt-2">Target vs Achievement</div>
            </div>
          </div>
        </div>
      }
    />
  );
}
