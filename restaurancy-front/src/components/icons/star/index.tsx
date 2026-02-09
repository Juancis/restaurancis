export const StarIcon = ({
  variant,
  className,
}: {
  variant: "full" | "half" | "empty";
  className?: string;
}) => {
  const baseClass = `w-4 h-4 ${className ?? ""}`;

  if (variant === "full") {
    return (
      <svg className={baseClass} fill="currentColor" stroke="none" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-5.82 3.25L7.38 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    );
  }
  if (variant === "half") {
    return (
      <svg
        className={baseClass}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          className="text-neutral-600"
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-5.82 3.25L7.38 14.14 2 9.27l6.91-1.01L12 2z"
        />
        <path
          d="M12 2 L 8.91 8.26 L 2 9.27 L 7 14.14 L 5.82 21.02 L 12 17.77 Z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  return (
    <svg
      className={baseClass}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path
        className="text-neutral-600"
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-5.82 3.25L7.38 14.14 2 9.27l6.91-1.01L12 2z"
      />
    </svg>
  );
};
