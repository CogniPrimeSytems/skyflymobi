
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
        <Image 
          src="/highlanders.png" 
          alt="Mbabane Highlanders Logo" 
          width={width}
          height={height}
          className="object-contain"
        />
      </div>
    );
  },
};
