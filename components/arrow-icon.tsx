const arrowPaths = {
  upRight: "M5 19 19 5M8 5h11v11",
  up: "M12 20V4m-7 7 7-7 7 7",
  down: "M12 4v16m-7-7 7 7 7-7",
};

export function ArrowIcon({
  direction = "upRight",
}: {
  direction?: keyof typeof arrowPaths;
}) {
  return (
    <svg
      className="arrow-icon"
      aria-hidden="true"
      focusable="false"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={arrowPaths[direction]} />
    </svg>
  );
}
