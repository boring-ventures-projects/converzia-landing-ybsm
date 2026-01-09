"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <main className="overflow-hidden">
      <div
        className={cn(
          "relative flex flex-col  h-[100vh] items-center justify-center bg-zinc-50 dark:bg-zinc-900  text-slate-950 transition-bg overflow-hidden",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            //   I'm sorry but this is what peak developer performance looks like // trigger warning
            className={cn(
              `
            [--white-gradient:repeating-linear-gradient(100deg,black_0%,black_7%,var(--transparent)_10%,var(--transparent)_12%,black_16%)]
            [--dark-gradient:repeating-linear-gradient(100deg,var(--converzia-lime)_0%,var(--converzia-lime)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--converzia-lime)_16%)]
            [--aurora:repeating-linear-gradient(100deg,var(--converzia-lime)_10%,var(--lime-300)_15%,var(--green-300)_20%,var(--emerald-200)_25%,var(--converzia-lime)_30%)]
            [background-image:var(--white-gradient),var(--aurora)]
            dark:[background-image:var(--dark-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[6px] saturate-150 brightness-125
            after:content-[""] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] 
            after:dark:[background-image:var(--dark-gradient),var(--aurora)]
            after:[background-size:300%,_150%] 
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-screen
            pointer-events-none
            absolute -inset-[10px] opacity-100 will-change-transform`,

              showRadialGradient &&
                `[mask-image:radial-gradient(ellipse_at_100%_0%,black_30%,var(--transparent)_85%)]`
            )}
          ></div>
        </div>
        {children}
      </div>
    </main>
  );
};