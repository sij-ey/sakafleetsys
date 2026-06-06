import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <div className="
      flex
      justify-between
      items-center
      mb-6
    ">
      <div>
        <h1 className="text-3xl font-bold text-white">
          Fleet Dashboard
        </h1>

        <p className="text-gray-300">
          Real-time vehicle monitoring
        </p>
      </div>

      <ThemeToggle />
    </div>
  );
};

export default Navbar;