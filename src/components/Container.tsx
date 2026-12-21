import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1600px] px-[20px] md:px-7 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}
