"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
export function Reset() {
  const { reset } = useDemo(),
    [done, set] = useState(false);
  return (
    <div className="row">
      <button
        className="btn outline"
        onClick={() => {
          if (
            confirm(
              "Restore all original demo records and remove your changes?",
            )
          ) {
            reset();
            set(true);
          }
        }}
      >
        Reset demo data
      </button>
      <span role="status">{done && "Original samples restored."}</span>
    </div>
  );
}
