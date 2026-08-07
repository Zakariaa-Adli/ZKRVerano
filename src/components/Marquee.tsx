import { type ReactNode } from "react";

export default function Marquee({
  children,
  duration = 30,
}: {
  children: ReactNode;
  duration?: number;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className="marquee-track"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div className="flex items-center shrink-0">{children}</div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
