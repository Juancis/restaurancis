import {IconProps} from "../icons.types";

export const ArrowRightIcon = ({className}: IconProps) => (
  <svg
    className={className ?? "h-5 w-5"}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
