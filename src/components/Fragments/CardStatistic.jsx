import Card from "../Elements/Card";
import BarsDataset from "../Elements/BarsDataset";

export default function CardStatistic({ data }) {
  return (
    <Card
      title="Statistics"
      desc={
        <>
          <select
            className="text-2xl font-bold"
            defaultValue="Weekly Comparison"
            aria-label="Statistic period">
            <option value="Weekly Comparison">Weekly Comparison</option>
          </select>

          <BarsDataset dataset={data} />
        </>
      }
    />
  );
}
