import { BarChart } from "@mui/x-charts/BarChart";

const dataset = [
  { month: "Jan", income: 8500000, expense: 2500000 },
  { month: "Feb", income: 7000000, expense: 3000000 },
  { month: "Mar", income: 9500000, expense: 4000000 },
  { month: "Apr", income: 8000000, expense: 3500000 },
  { month: "Mei", income: 11000000, expense: 4500000 },
  { month: "Jun", income: 9000000, expense: 3200000 },
];

export default function BarsDataset() {
  return (
    <div className="bars-dataset-chart">
      <BarChart
        dataset={dataset}
        xAxis={[{ scaleType: "band", dataKey: "month" }]}
        series={[
          { dataKey: "income", label: "Income", color: "#8ee8c2" },
          { dataKey: "expense", label: "Expense", color: "#9bbbd8" },
        ]}
        height={280}
        margin={{ left: 65, right: 20, top: 25, bottom: 35 }}
        sx={{
          "& .MuiChartsAxis-tickLabel": { fill: "rgba(255,255,255,0.85)" },
          "& .MuiChartsAxis-line": { stroke: "rgba(255,255,255,0.3)" },
          "& .MuiChartsAxis-tick": { stroke: "rgba(255,255,255,0.3)" },
          "& .MuiChartsLegend-label": { fill: "white" },
        }}
      />
    </div>
  );
}
