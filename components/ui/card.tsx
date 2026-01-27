"use client";
import React from "react";
import { cn } from "@/lib/utils";

export const Card = ({
  children,
  className,
  containerClassName,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  return (
    <div className={cn("relative p-[1px] group overflow-hidden rounded-3xl", containerClassName)}>
      {/* The Moving Gradient Border */}
      <div className="absolute inset-0 h-full w-full animate-shimmer bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] border-transparent" />
      
      {/* The Inner Card */}
      <div className={cn("relative h-full bg-black rounded-[23px] p-6 border border-white/10 group-hover:border-white/20 transition-colors z-10", className)}>
        {children}
      </div>
    </div>
  );
};