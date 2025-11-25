export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="64" height="64" rx="16" fill="#FFC700" />
    <path
      d="M20 40C20 32 26 26 34 26C42 26 48 32 48 42C48 50 42 56 34 56C26 56 20 50 20 42"
      stroke="#050505"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M38 18H24L26 26H40"
      stroke="#050505"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)
