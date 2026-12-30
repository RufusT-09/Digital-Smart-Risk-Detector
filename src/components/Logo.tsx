export function SentinelLogo({
  dark: _dark = true,
  size = 32,
}: {
  dark?: boolean;
  size?: number;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer cybersecurity shield */}
        <path
          d="M18 3L5.5 7.8V16.8C5.5 24.4 10.7 30.8 18 33C25.3 30.8 30.5 24.4 30.5 16.8V7.8L18 3Z"
          fill="#17232B"
          stroke="#00C897"
          strokeWidth="1.75"
        />
        {/* Digital payment chevron / arrow motif */}
        <path
          d="M12.5 19.2L17.2 12.2L19.4 16.2L23.5 13.5L18.8 22.8L16.3 18.6L12.5 19.2Z"
          fill="#00A878"
        />
        {/* Subtle AI node point */}
        <circle cx="24" cy="11.5" r="2" fill="#A7F3D0" />
      </svg>
      <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap text-white">
        UPI Sentinel
      </span>
    </span>
  );
}
