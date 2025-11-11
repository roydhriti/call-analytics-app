import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function CallDurationChart({ data }: { data: any[] }) {
  return (
    <div className="bg-gray-900 p-5 rounded-xl border border-gray-700 mt-8">
      <h2 className="text-xl mb-4 font-bold">Call Duration Analysis</h2>

      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <AreaChart
            data={data}
            margin={{ top: 10, right: 20, left: 20, bottom: 10 }}  // ✅ FIX
          >
            <defs>
              <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3ba4e8" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#3ba4e8" stopOpacity={0.2} />
              </linearGradient>
            </defs>

            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" hide />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="calls"
              stroke="#3ba4e8"
              fillOpacity={1}
              fill="url(#colorCalls)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
