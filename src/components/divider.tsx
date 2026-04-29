export function DividerWave({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className="pointer-events-none relative h-8 w-full overflow-hidden text-biscuit-dark/40 sm:h-10"
      aria-hidden="true"
    >
      <svg
        className={flip ? "absolute inset-x-0 bottom-0 rotate-180" : "absolute inset-x-0 bottom-0"}
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24C240 8 480 40 720 24C960 8 1200 40 1440 24V48H0V24Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
