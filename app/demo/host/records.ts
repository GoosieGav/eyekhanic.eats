import type { Guest } from "@/lib/types";

export function attendance(guests: Guest[]) {
  const confirmed = guests.filter((g) => g.status === "confirmed");
  return {
    confirmed,
    booked: size(confirmed),
    arrived: size(confirmed.filter((g) => g.checkedIn)),
    waiting: size(guests.filter((g) => g.status === "waitlist")),
  };
}

export function size(guests: Guest[]) {
  return guests.reduce((sum, guest) => sum + guest.quantity, 0);
}

// Keep spreadsheet readers from interpreting guest input as a formula.
function cell(value: string | number | undefined) {
  const text = String(value ?? "")
    .replace(/[\r\n\t]/g, " ")
    .replaceAll('"', '""');
  return '"' + (/^\s*[=+@\-＝＋－＠]/u.test(text) ? "'" : "") + text + '"';
}

export function exportList(guests: Guest[], id: string) {
  const rows = [
    [
      "Ticket",
      "Name",
      "Email",
      "Party size",
      "Status",
      "Checked in",
      "Dish",
      "Category",
      "Notes",
      "Contribution",
      "Dietary",
      "Access",
      "Answer",
    ],
    ...guests.map((g) => [
      g.id,
      g.name,
      g.email,
      g.quantity,
      g.status,
      g.checkedIn ? "Yes" : "No",
      g.dish,
      g.category,
      g.dishNotes,
      g.contribution ? "Pledged" : "",
      g.dietary,
      g.access,
      g.answer,
    ]),
  ];
  const csv = rows.map((row) => row.map(cell).join(",")).join("\r\n");
  const file = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
  );
  const anchor = document.createElement("a");
  anchor.href = file;
  anchor.download = "demo-" + id + "-guests.csv";
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(file), 15000);
}
