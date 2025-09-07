export const InlineSpinner = ({ className = "w-4 h-4 border-white" }) => (
  <div
    className={`animate-spin rounded-full border-t-2 border-b-2 ${className}`}
  ></div>
);
