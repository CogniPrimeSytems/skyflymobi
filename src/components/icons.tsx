import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 0L96.65 25V75L50 100L3.35 75V25L50 0Z" fill="currentColor"/>
      <path d="M50 15L84.64 32.5V67.5L50 85L15.36 67.5V32.5L50 15Z" stroke="hsl(var(--card-foreground))" strokeWidth="5"/>
      <text x="50" y="58" textAnchor="middle" fill="hsl(var(--card-foreground))" fontSize="30" fontFamily="Poppins" fontWeight="bold">MH</text>
    </svg>
  ),
};
