// Stand-in for real photography until VIREX provides it.
// Replace with next/image once real files are available.
export function ImagePlaceholder({
  label,
  className = "",
  dark = false,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center border border-dashed p-4 text-center text-sm ${
        dark
          ? "border-[#7F95C7] bg-[#1B3F8C] text-[#DCE4F5]"
          : "border-[#9AA8C2] bg-[#E4E9F2] text-[#44546F]"
      } ${className}`}
    >
      {label}
    </div>
  );
}
