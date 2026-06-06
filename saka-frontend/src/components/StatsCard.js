import { motion } from "framer-motion";

const StatsCard = ({ title, value }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="
        backdrop-blur-lg
        bg-white/10
        border border-white/20
        rounded-2xl
        p-6
        shadow-xl
        text-white
      "
    >
      <h3 className="text-gray-300">{title}</h3>

      <p className="text-3xl font-bold mt-2 text-cyan-400">
        {value}
      </p>
    </motion.div>
  );
};

export default StatsCard;