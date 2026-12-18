"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { type Demo, demoSchema } from "./types";
import { seed } from "./seed";

const key = "eyekhanic-demo-v1";
type Change = (prev: Demo) => Demo;
const Context = createContext<{
  ready: boolean;
  data: Demo;
  update: (change: Change) => void;
  reset: () => void;
} | null>(null);
export function useDemo() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("DemoProvider missing");
  return ctx;
}
function read() {
  const value = localStorage.getItem(key);
  return value ? demoSchema.parse(JSON.parse(value)) : seed;
}
export function DemoProvider({ children }: { children: ReactNode }) {
  const [data, set] = useState(seed),
    [ready, loaded] = useState(false),
    [warning, warn] = useState("");
  useEffect(() => {
    const sync = () => {
      try {
        set(read());
        warn("");
      } catch {
        warn(
          "Saved demo unavailable. Reset this browser’s demo or allow site storage.",
        );
      }
      loaded(true);
    };
    const listen = (e: StorageEvent) => {
      if (e.key === key || !e.key) sync();
    };
    sync();
    window.addEventListener("storage", listen);
    return () => window.removeEventListener("storage", listen);
  }, []);
  const update = useCallback(
    (fn: Change) => {
      let prior = data;
      try {
        prior = read();
      } catch {
        /* private mode or damaged data */
      }
      const next = fn(prior);
      try {
        localStorage.setItem(key, JSON.stringify(demoSchema.parse(next)));
        warn("");
      } catch {
        warn("Changes are temporary. Storage is unavailable or full.");
      }
      set(next);
    },
    [data],
  );
  function reset() {
    update(() => seed);
  }
  return (
    <Context.Provider value={{ ready, data, update, reset }}>
      {warning && (
        <div role="alert">
          {warning}{" "}
          <button
            onClick={() => {
              if (confirm("Reset all sample data?")) reset();
            }}
          >
            Reset demo
          </button>
        </div>
      )}
      {children}
    </Context.Provider>
  );
}
