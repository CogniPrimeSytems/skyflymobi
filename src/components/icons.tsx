import Image from "next/image";
import type { SVGProps } from "react";

export const Icons = {
  logo: (props: Omit<React.ComponentProps<typeof Image>, 'src' | 'alt'>) => (
    <Image 
      src="/highlanders_logo.png" 
      alt="Mbabane Highlanders Logo" 
      width={100} 
      height={100} 
      {...props} 
    />
  ),
};
