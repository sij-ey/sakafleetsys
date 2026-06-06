import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaMap,
  FaCar,
  FaTruck,
  FaSatelliteDish,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="
        w-64
        min-h-screen
        backdrop-blur-xl
        bg-white/10
        border-r
        border-white/20
        text-white
        p-6
        shadow-xl
      "
    >
      <h1 className="text-3xl font-bold text-cyan-400">
        SAKA
      </h1>

      <nav className="mt-10 flex flex-col gap-6">
        <Link
          to="/"
          className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-200"
        >
          <FaMap />
          Dashboard
        </Link>

        <Link
          to="/drivers"
          className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-200"
        >
          <FaTruck />
          Drivers
        </Link>

        <Link
          to="/vehicles"
          className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-200"
        >
          <FaCar />
          Vehicles
        </Link>

        <Link
          to="/trackers"
          className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-200"
        >
          <FaSatelliteDish />
          Trackers
        </Link>

        <Link
          to="/vehicle-details"
          className="flex items-center gap-3 hover:text-cyan-400 transition-colors duration-200"
        >
          <FaCar />
          Vehicle Details
        </Link>
      </nav>
    </motion.div>
  );
}