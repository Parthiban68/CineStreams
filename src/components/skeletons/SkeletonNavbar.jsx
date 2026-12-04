import React from "react";
import SkeletonBase from "./SkeletonBase";

const SkeletonNavbar = ({ className = "" }) => (
  <>
    <div
      aria-hidden="true"
      className={`hidden h-screen w-[72px] shrink-0 flex-col border-r border-white/[0.08] bg-[#090b0d]/95 px-2 py-4 md:flex ${className}`}
    >
      <SkeletonBase className="mx-auto h-9 w-9 rounded-xl" />
      <div className="mt-8 space-y-3">
        {Array.from({ length: 8 }).map((_, index) => (
          <SkeletonBase key={index} className="mx-auto h-10 w-10 rounded-xl" />
        ))}
      </div>
    </div>
    <div
      aria-hidden="true"
      className={`flex h-16 w-full items-center justify-between border-b border-white/10 bg-color-bg/95 px-4 md:hidden ${className}`}
    >
      <SkeletonBase className="h-10 w-10 rounded-full" />
      <SkeletonBase className="h-5 w-28 rounded-md" />
      <SkeletonBase className="h-10 w-10 rounded-full" />
    </div>
  </>
);

export default SkeletonNavbar;
