
import Image from "next/image";
import { cn } from "@/lib/utils";

export const Icons = {
  logo: (props: Omit<React.ComponentProps<typeof Image>, 'src' | 'alt'>) => {
    // The wrapper div is necessary for layout="fill" to work correctly.
    // It creates a positioned container for the Image component.
    return (
      <div {...props} className={cn("relative", props.className)}>
        <Image 
          src="/highlanders_logo.png" 
          alt="Mbabane Highlanders Logo" 
          layout="fill"
          className="rounded-full object-cover"
        />
      </div>
    );
  },
};
