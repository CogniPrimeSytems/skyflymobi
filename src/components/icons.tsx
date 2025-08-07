
import Image from "next/image";
import { cn } from "@/lib/utils";

type IconProps = Omit<React.ComponentProps<typeof Image>, 'src' | 'alt'> & {
  width?: number;
  height?: number;
};


export const Icons = {
  logo: ({ width = 48, height = 48, ...props }: IconProps) => {
    return (
      <div {...props} style={{ width, height }} className={cn("relative", props.className)}>
        <Image 
          src="/highnewlogo.png" 
          alt="Mbabane Highlanders Logo" 
          layout="fill"
          className="object-contain"
        />
      </div>
    );
  },
};
