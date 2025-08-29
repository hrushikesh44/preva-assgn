export default function IPhoneOutline({
    fill
}: {
    fill: string
}) {
  return (
    <div className="md:flex items-center justify-center hidden ">
      <svg
        width="200"
        height="400"
        viewBox="0 0 200 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Main body outline */}
        <rect
          x="10"
          y="10"
          width="180"
          height="380"
          rx="40"
          ry="40"
          stroke="#1f2937"
          strokeWidth="3"
          fill="white"
        />
        
        {/* Screen area */}
        <rect
          x="25"
          y="60"
          width="150"
          height="280"
          rx="8"
          ry="8"
          stroke="#374151"
          strokeWidth="1"
          fill={fill}
        />
        
        {/* Dynamic Island (modern iPhone) */}
        <rect
          x="75"
          y="25"
          width="50"
          height="20"
          rx="10"
          ry="10"
          fill="#1f2937"
        />
        
        {/* Home indicator */}
        <rect
          x="85"
          y="360"
          width="30"
          height="4"
          rx="2"
          ry="2"
          fill="#6b7280"
        />
        
        {/* Side buttons */}
        {/* Volume buttons */}
        <rect
          x="5"
          y="80"
          width="3"
          height="20"
          rx="1.5"
          fill="#9ca3af"
        />
        <rect
          x="5"
          y="110"
          width="3"
          height="20"
          rx="1.5"
          fill="#9ca3af"
        />
        
        {/* Power button */}
        <rect
          x="192"
          y="100"
          width="3"
          height="30"
          rx="1.5"
          fill="#9ca3af"
        />
        
        {/* Mute switch */}
        <rect
          x="5"
          y="50"
          width="3"
          height="15"
          rx="1.5"
          fill="#9ca3af"
        />
      </svg>
    </div>
  );
}