"use client";
import * as React from "react";
import { cn } from "./utils";

type SliderProps = {
  value: number[];
  onValueChange: (v: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
};

export function Slider({ value, onValueChange, min=0, max=100, step=1, className }: SliderProps) {
  const v = value?.[0] ?? 0;
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        onChange={(e)=>onValueChange([Number(e.target.value)])}
        className="w-full h-2 rounded-lg appearance-none bg-gray-200"
      />
      <span className="w-16 text-right text-xs text-gray-600">{v}</span>
    </div>
  );
}
