
import Image from "next/image";
import { cn } from "@/lib/utils";

type IconProps = {
  width?: number;
  height?: number;
  className?: string;
};


export const Icons = {
  logo: ({ width = 48, height = 48, className, ...props }: IconProps) => {
    return (
      <div {...props} style={{ width, height }} className={cn("relative", className)}>
        {/* Placeholder for Skyfly.mobi logo */}
        <svg
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
        >
            <rect width="100" height="100" rx="20" fill="hsl(var(--primary))" />
            <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fontSize="50"
            fontWeight="bold"
            fill="hsl(var(--primary-foreground))"
            >
            S
            </text>
        </svg>
      </div>
    );
  },
};
