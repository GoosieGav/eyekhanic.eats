import { Suspense } from "react";
import { Directory } from "./directory";
export default function Page() {
  return (
    <div className="wrap section listing">
      <h1 className="page-title">Gatherings</h1>
      <Suspense fallback={<p>Checking the calendar…</p>}>
        <Directory />
      </Suspense>
    </div>
  );
}
