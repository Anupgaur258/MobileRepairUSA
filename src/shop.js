import { useState, useEffect } from "react";

const range = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);
export const devices = {
  iPhone: range(11, 18)
    .reverse()
    .flatMap((n) =>
      [
        "",
        " Pro",
        " Pro Max",
        ...([12, 13].includes(n) ? [" mini"] : []),
        ...([14, 15, 16].includes(n) ? [" Plus"] : []),
      ].map((s) => "iPhone " + n + s),
    )
    .concat(["iPhone Air", "iPhone 16e", "iPhone 17e", "iPhone SE", "Other"]),
  Samsung: [
    ...range(20, 26)
      .reverse()
      .flatMap((n) =>
        ["", "+", " Ultra", " FE"].map((s) => "Galaxy S" + n + s),
      ),
    ...range(3, 7)
      .reverse()
      .flatMap((n) => ["Galaxy Z Flip" + n, "Galaxy Z Fold" + n]),
    ...["16", "25", "35", "36", "54", "55", "56"].map((n) => "Galaxy A" + n),
    "Galaxy Note 20 Ultra",
    "Other",
  ],
  Android: ["Google Pixel", "OnePlus", "Motorola", "Other"],
  iPad: ["iPad", "iPad Pro", "iPad mini", "iPad Air", "Other"],
  Tablet: ["Samsung Galaxy Tab", "Amazon Fire", "Surface", "Other"],
  Laptop: [
    "MacBook Pro",
    "MacBook Air",
    "HP",
    "Dell",
    "Lenovo",
    "ASUS",
    "Other",
  ],
  "Other device": ["Console", "Watch", "Headphones", "Other"],
};
export const articles = {
  "Privacy policy":
    "We use contact details, device information, inspection images and support messages to schedule and document repairs. Payment details go to Stripe during online checkout. Contact us to request access, correction or deletion. Never submit device passcodes.",
  "Terms & conditions":
    "A request reserves a time pending staff confirmation. Back up your device before handoff. Inspection and repair are authorized separately. The final quote replaces the online estimate only after approval. Display and battery repairs have a 6-month limited warranty from handover. Physical damage is not covered.",
  "Refund policy":
    "Cancel before inspection in your portal. For paid bookings, request a refund in the repair message thread. Staff review and issue eligible refunds to the original payment method. Cancellation alone does not issue a refund.",
  "Warranty policy":
    "For 6 months from handover, we will fix defects in our display or battery repairs at no charge. Only the repaired display or battery is covered. Physical damage, including cracks, drops and impact damage, is not covered. Liquid damage, normal wear and unrelated faults are also excluded. Contact FIXTRIX with your repair ID for help.",
  "Battery care guide":
    "Look at battery health and daily usage together. A single app can account for sudden drain. Compare a few normal days after updating apps. If runtime stays short or the phone shuts down with charge left, book a battery diagnostic.",
  "Device data guide":
    "Before drop-off, back up photos and messages and check that you can open your backup. Use repair mode if your device supports it. Agree on which functions the technician may test. Keep passwords and one-time codes private.",
  "Make your tech last":
    "Tacoma rain and daily commutes can be rough on electronics. Keep a dry pouch in your bag, carry charging cables loosely coiled and inspect the case edges periodically for trapped grit.",
  "FIXTRIX Field Notes":
    "Open a guide below for battery care, preparing for a repair or everyday device care.",
};
async function request(action, fields = {}) {
  const res = await fetch("/api", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...fields, action }),
  });
  const data = await res.json();
  if (!res.ok) throw Error(data.error);
  return data;
}
export function useShop() {
  const [shop, set] = useState({ services: [], reviews: [], slots: [] }),
    [notice, say] = useState("");
  async function run(action, fields, success) {
    try {
      const result = action === "state" ? null : await request(action, fields);
      if (action === "book" && fields.deposit) {
        try {
          const checkout = await request("pay", { id: result.id });
          location.assign(checkout.url);
        } catch {
          location.assign(
            "/tracking?booked=" +
              encodeURIComponent(result.id) +
              "&checkout=retry",
          );
        }
        return;
      }
      if (result?.url) {
        location.assign(result.url);
        return;
      }
      set(await request("state"));
      say(
        action==="pinSend" ? "If eligible, check your mobile for an SMS code." : result?.id && action === "book"
          ? "Request received • " + result.id
          : action === "state"
            ? ""
            : "Saved",
      );
      success?.(result);
    } catch (e) {
      say(e.message);
    }
  }
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("paid");
    if (id) {
      history.replaceState(null, "", "/tracking");
      queueMicrotask(() => run("sync", { id }));
    } else queueMicrotask(() => run("state"));
  }, []);
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    if (!shop.email || shop.staff) return;
    let disposed = false,
      busy = false;
    async function refresh() {
      if (document.hidden || busy || disposed) return;
      busy = true;
      try {
        const changes = await request("follow");
        const changed =
          changes.length !== shop.jobs.length ||
          changes.some(
            (v, i) =>
              v.id !== shop.jobs[i]?.id ||
              v.status !== shop.jobs[i]?.status ||
              v.events !== shop.jobs[i]?.history.length,
          );
        const fresh = changed ? await request("state") : null;
        if (!disposed) {
          setOffline(false);
          set((current) =>
            current !== shop
              ? current
              : fresh || {
                  ...current,
                  jobs: current.jobs.map((j, i) => ({
                    ...j,
                    trip: changes[i].trip,
                  })),
                },
          );
        }
      } catch {
        if (!disposed) {
          setOffline(true);
          try {
            const fresh = await request("state");
            if (!disposed && !fresh.email) set(fresh);
          } catch {}
        }
      } finally {
        busy = false;
      }
    }
    const timer = setInterval(refresh, 5000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      disposed = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [shop]);
  return { shop, run, notice, say, offline };
}
