"use client";
import { capabilities, firm } from "@/lib/site";

/** Opens the visitor's email with the request filled in, addressed to the office. No server, nothing stored. */
export default function RfqForm() {
  return (
    <form
      className="rfq"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = (k: string) => String(f.get(k) ?? "").trim();
        const subject = `Bid request: ${v("type") || "Project"}${v("org") ? `, ${v("org")}` : ""}`;
        const body = [
          `Name: ${v("name")}`,
          `Agency or company: ${v("org")}`,
          `Phone: ${v("phone")}`,
          `Email: ${v("email")}`,
          `Project type: ${v("type")}`,
          `Bid date: ${v("bid")}`,
          "",
          v("message"),
        ].join("\n");
        window.location.href = `mailto:${firm.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {[["name", "Name", "text", "name"], ["org", "Agency or company", "text", "organization"], ["phone", "Phone", "tel", "tel"], ["email", "Email", "email", "email"]].map(([n, l, t, ac]) => (
          <label key={n} className="field">
            <span>{l}</span>
            <input name={n} type={t} autoComplete={ac} required={n === "name"} />
          </label>
        ))}
        <label className="field">
          <span>Project type</span>
          <select name="type" defaultValue="">
            <option value="" disabled>Choose one</option>
            {capabilities.map((c) => <option key={c.key}>{c.name}</option>)}
            <option>Design-build</option>
            <option>Preconstruction</option>
          </select>
        </label>
        <label className="field">
          <span>Bid date</span>
          <input name="bid" type="date" />
        </label>
        <label className="field sm:col-span-2">
          <span>Project and location</span>
          <textarea name="message" rows={5} />
        </label>
      </div>
      <button type="submit" className="btn mt-6">Send request</button>
      <p className="mt-4 text-[14px] muted">Opens your email, addressed to {firm.email}.</p>
    </form>
  );
}
