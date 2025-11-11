import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

interface PieDataItem {
  name: string;
  value: number;
  color?: string;
  [key: string]: any; // Add this for Recharts compatibility
}

interface ChartCardProps {
  title: string;
  data: PieDataItem[];
}

export default function ChartCard({ title, data }: ChartCardProps) {
  return (
    <div className="bg-gray-900 p-6 rounded-xl shadow-xl border border-gray-700">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>

      <PieChart width={500} height={350}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={70}
          outerRadius={120}
          paddingAngle={4}
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color || "#8884d8"} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
