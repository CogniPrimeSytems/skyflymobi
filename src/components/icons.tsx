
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
          viewBox="0 0 200 60"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <text
            x="0"
            y="45"
            fontFamily="Poppins, sans-serif"
            fontSize="48"
            fontWeight="bold"
            fill="hsl(var(--primary))"
          >
            SKY
          </text>
          <text
            x="105"
            y="45"
            fontFamily="Poppins, sans-serif"
            fontSize="48"
            fontWeight="bold"
            fill="hsl(210, 10%, 60%)"
          >
            FLY
          </text>
           <path
              d="M 20 50 C 60 0, 100 0, 140 50"
              stroke="hsl(210, 10%, 60%)"
              fill="transparent"
              strokeWidth="5"
              strokeLinecap="round"
            />
        </svg>
      </div>
    );
  },
};
