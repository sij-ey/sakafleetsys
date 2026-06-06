import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { time: "10:00", speed: 40 },
  { time: "10:05", speed: 55 },
  { time: "10:10", speed: 70 },
  { time: "10:15", speed: 50 },
];

const SpeedChart = () => {
  return (
    <div className="
      backdrop-blur-lg
      bg-white/10
      border border-white/20
      rounded-2xl
      p-5
      h-80
    ">
      <h2 className="text-white mb-4 text-xl">
        Speed Analytics
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <XAxis dataKey="time" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="speed"
            stroke="#22d3ee"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpeedChart;