import { useState, useRef } from "react";

const SerivceCard = ({ serive, index }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xl shadow-gray-100 dark:shadow-white/10 cursor-pointer"
    >
      <div
        className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 w-[300px] h-[300px] absolute z-0 transition-opacity duration-500 mix-blend-lighten ${
          isHovered ? "opacity-70" : "opacity-0"
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      ></div>

      <div className="flex items-center gap-6 sm:gap-10 p-8 hover:p-7.5 hover:m-0.5 transition-all duration-300 rounded-[10px] bg-white dark:bg-gray-900 z-10 relative h-full">
        <div className="shrink-0">
          <img
            src={serive.icon}
            className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 dark:bg-gray-800 rounded-full p-3 shadow-sm"
            alt={serive.title}
          />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg sm:text-xl mb-2 text-gray-800 dark:text-white">
            {serive.title}
          </h3>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
            {serive.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SerivceCard;
