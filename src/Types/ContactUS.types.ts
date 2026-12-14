import type { ReactNode } from "react";

export interface IconButtonProps {
  icon: ReactNode;
  highlight?: boolean;
  label: string;
}

export interface SocialLink {
  name: string;
  icon: ReactNode;
  href: string;
  highlight?: boolean;
}
