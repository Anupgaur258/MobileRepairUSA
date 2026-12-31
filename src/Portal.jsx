import { useEffect, useState } from "react";
import "./portal.css";
import { articles, devices } from "./shop.js";
function Login({run,recovery}) {
 const [mode,setMode]=useState("pinLogin");
 const legacy=mode==="login",reset=mode==="pinReset";
 return <form className="fx" onSubmit={e=>{
   e.preventDefault();
   const values=Object.fromEntries(new FormData(e.currentTarget));
   run(mode,values);
 }}>
 <h3>{legacy?"Existing email account":reset?"Reset PIN":"My bookings"}</h3>
 {legacy?<><label>Email<input name="email" type="email" required/></label><label>Password<input type="password" name="password" required/></label></>:<>
 <label>Registered mobile<input type="tel" name="phone" autoComplete="tel" required/></label>
 {reset&&<><button type="button" onClick={e=>run("pinSend",{phone:e.currentTarget.form.elements.phone.value})}>Request SMS code</button><label>SMS code<input name="code" inputMode="numeric" autoComplete="one-time-code" required/></label></>}
 <label>{reset?"New six-digit PIN":"Six-digit PIN"}<input name="pin" type="password" inputMode="numeric" maxLength={6} pattern="[0-9]{6}" required autoComplete={reset?"new-password":"current-password"}/></label></>}
 <button>{reset?"Reset and sign in":"Sign in"}</button>
 <button type="button" className="soft" onClick={()=>setMode(legacy||reset?"pinLogin":"login")}>{legacy||reset?"Mobile sign in":"Use existing email account"}</button>
 {!legacy&&!reset&&(recovery?<button type="button" className="soft" onClick={()=>setMode("pinReset")}>Forgot PIN?</button>:<p>SMS reset is unavailable. <a href="/contact">Contact FIXTRIX</a> for help.</p>)}
 <a href="/booking">First visit? Create a PIN when booking</a>
 </form>;
}
function Schedule({ slots }) {
  const [date, set] = useState("");
  const days = [...new Set(slots.map((s) => s.slice(0, 10)))];
  const current = days.includes(date) ? date : days[0];
  return (
    <>
      <label>
        Appointment calendar · Tacoma
        <input
          type="date"
          min={days[0]}
          max={days.at(-1)}
          value={current || ""}
          onChange={(e) => {
            if (days.includes(e.target.value)) set(e.target.value);
            else
              window.alert(
                "No openings on this date. Please select an available date below.",
              );
          }}
        />
        Available dates
        <select
          required
          value={current || ""}
          onChange={(e) => set(e.target.value)}
        >
          {days.map((d) => (
            <option value={d} key={d}>
              {new Date(d + "T12:00").toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </option>
          ))}
        </select>
      </label>
      <div className="hours" key={current}>
        {slots
          .filter((s) => s.startsWith(current))
          .map((s) => (
            <label key={s}>
              <input type="radio" name="slot" value={s} required />
              <span>{s.slice(-5)}</span>
            </label>
          ))}
        {!current && "No available slots"}
      </div>
    </>
  );
}
export function Booking({ store, device, setDevice, service, setService }) {
  const { shop, run } = store;
  const [model, select] = useState(""),
    [pickup, toggle] = useState(false);
  const selected = devices[device].includes(model) ? model : devices[device][0];
  const item = shop.services.find((s) => s.id === service) || shop.services[0];
  return (
    <div className="booking-form fx">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const fields = Object.fromEntries(new FormData(e.target));
          run(
            "book",
            {
              ...fields,
              authorized: fields.authorized === "on",
              device,
              model: fields.custom || selected,
              service: item?.id,
            },
            (result) =>
              location.assign(
                "/tracking?booked=" + encodeURIComponent(result.id),
              ),
          );
        }}
      >
        <div className="pair">
          <label>
            Device
            <select
              value={device}
              onChange={(e) => {
                setDevice(e.target.value);
                select("");
              }}
            >
              {Object.keys(devices).map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <label>
            Model
            <select value={selected} onChange={(e) => select(e.target.value)}>
              {devices[device].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
        </div>
        {selected === "Other" && (
          <label>
            Model name
            <input name="custom" required />
          </label>
        )}
        <label>
          Storage
          <select name="storage" required defaultValue="">
            <option disabled value="">
              Choose capacity
            </option>
            {[
              "32 GB",
              "64 GB",
              "128 GB",
              "256 GB",
              "512 GB",
              "1 TB",
              "2 TB",
              "Other / Unsure",
            ].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <small>
          Choose the closest match. Models and capacities are subject to
          confirmation.
        </small>
        <label>
          Repair needed
          <select
            value={item?.id || ""}
            onChange={(e) => setService(e.target.value)}
            required
          >
            {shop.services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </label>
        {item && (
          <div className="estimate">
            {item.image && <img src={item.image} alt={item.title} />}
            <strong>From ${item.amount}</strong> {item.description}
          </div>
        )}
        <Schedule slots={shop.slots} />
        <label>
          Handoff
          <select
            name="method"
            onChange={(e) => toggle(e.target.value === "Pickup")}
          >
            <option>Drop-off</option>
            <option>Pickup</option>
          </select>
        </label>
        {
          <label>
            {pickup ? "Pickup address" : "Service address"}
            <input name="address" required />
          </label>
        }
        <label>
          Repair description (optional)
          <textarea name="description" maxLength={500} />
        </label>
        <label>
          Full name
          <input name="name" required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required placeholder="+1…" />
        </label>
        {shop.channels?.sms && <label>
          <input type="checkbox" name="sms" /> Send SMS updates
        </label>}
        {shop.channels?.whatsapp && <label>
          <input type="checkbox" name="whatsapp" /> Send WhatsApp updates
        </label>}
        <label>
          <input type="checkbox" required name="authorized" /> I authorize
          inspection and accept the{" "}
          <a href="/terms" target="_blank" rel="noreferrer">
            booking terms
          </a>
          . I’ll approve repair costs separately.
        </label>
        {shop.payments && item && (
          <label>
            <input type="checkbox" name="deposit" /> Pay a $
            {Math.min(25, item.amount).toFixed(2)} deposit through Stripe after
            reserving my slot. This counts toward my final bill.
          </label>
        )}
        {shop.staff ? (
          <p>Staff session active.</p>
        ) : shop.email ? (
          <button>Request appointment →</button>
        ) : (
          <p>Sign in below to submit your request.</p>
        )}
      </form>
      {!shop.email && <Login run={run} recovery={shop.pinRecovery} />}
    </div>
  );
}
function LiveTrip({ j, offline }) {
  const [now,setNow]=useState(()=>Date.now());
  useEffect(()=>{
    const timer=setInterval(()=>setNow(Date.now()),5000);
    return ()=>clearInterval(timer);
  },[]);
  const point =
    !offline && j.trip?.position && now - j.trip.position.timestamp < 60000
      ? j.trip.position
      : null;
  const left = Math.ceil((Date.parse(j.eta) - now) / 60000);
  const eta = new Date(j.eta).toLocaleTimeString("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
  });
  const dest = j.destination;
  let dx, dy, meters, scale;
  if (point && dest) {
    dx = (point.lng - dest.lng) * 111320 * Math.cos((dest.lat * Math.PI) / 180);
    dy = (dest.lat - point.lat) * 111320;
    meters = Math.hypot(dx, dy);
    scale = 68 / Math.max(150, 2 ** Math.ceil(Math.log2(Math.max(1, meters))));
  }
  return (
    <section className="live-trip">
      <small>RIDER · {j.rider}</small>
      {j.trip?.accepted ? <a href={"tel:" + j.trip.phone}>Call rider ? {j.trip.phone}</a> :
        <p>{j.trip ? "Waiting for rider to accept" : "Awaiting a new assignment"}</p>}
      <h3>Estimated arrival {eta} PT</h3>
      <p>
        {left > 0
          ? left + " min left · set by dispatch"
          : "Waiting for an updated estimate"}
      </p>
      {point && dest && (
        <>
          <svg
            viewBox="0 0 320 180"
            role="img"
            aria-label="Rider location relative to the address pin, north up"
          >
            <g fill="none" stroke="#495467">
              <circle cx="160" cy="90" r="70" />
              <circle cx="160" cy="90" r="45" />
              <circle cx="160" cy="90" r="22" />
              <path d="M160 16v148M76 90h168" />
            </g>
            <text x="16" y="24" fill="#ccc" fontSize="12">
              ↑ N
            </text>
            <path
              d={`M160 90l${dx * scale} ${dy * scale}`}
              stroke="#ffb47f"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <g transform="translate(160 90)">
              <circle r="11" fill="#fff" />
              <path d="M-6 0L0-6 6 0V6H-6Z" fill="#293849" />
            </g>
            <g transform={`translate(${160 + dx * scale} ${90 + dy * scale})`}>
              <circle r="14" fill="#ffa26b44" />
              <circle r="7" fill="#ff9653" stroke="#fff" strokeWidth="2" />
            </g>
          </svg>
          <b>{(meters / 1609.344).toFixed(2)} mi straight-line distance</b>
          <p>Orange dot · rider &nbsp; House · your pin</p>
        </>
      )}
      {point ? (
        <p>
          GPS · {point.lat.toFixed(5)}, {point.lng.toFixed(5)} · ±
          {point.accuracy} m<br />
          Updated {new Date(point.timestamp).toLocaleTimeString()}
        </p>
      ) : (
        <p>
          {offline
            ? "Connection lost. Retrying…"
            : "Waiting for a recent GPS update from the rider."}
        </p>
      )}
      <p>{j.address}</p>
    </section>
  );
}
function Repair({ j, shop, run, offline }) {
  const act = (a, x) => run(a, { ...x, id: j.id });
  const paid = j.payments.reduce((s, p) => s + p.cents, 0) / 100;
  const invoice = j.invoice;
  const usd = cents => "$" + (cents / 100).toFixed(2);
  const documentText = invoice && [
    "FIXTRIX | Tacoma, WA",
    "Invoice " + invoice.number,
    "Order " + j.id,
    "Issued " + new Date(invoice.issuedAt).toLocaleString("en-US", { timeZone: "America/Los_Angeles" }) + " PT",
    "",
    invoice.customer,
    invoice.email,
    invoice.device,
    invoice.service,
    "",
    "Repair total " + usd(invoice.totalCents),
    "Paid at handover " + usd(invoice.paidCents),
    "Balance at handover " + usd(invoice.totalCents - invoice.paidCents),
    "Warranty through " + invoice.warranty,
  ].join("\n");
  const receipts = [
    "FIXTRIX • Tacoma, WA",
    j.invoice ? "Payment history" : j.quote ? "Quote" : "Estimate",
    j.id,
    j.name,
    j.email,
    j.model,
    j.storage,
    j.issue,
    j.slot + " PT",
    (j.quote ?? j.estimate) == null ? "Quote after inspection" : "Total $" + (j.quote ?? j.estimate),
    ...j.payments.map((p) => p.at + " Receipt " + p.id + " $" + p.cents / 100),
    "Net paid $" + paid.toFixed(2),
    j.warranty
      ? "Warranty certificate • covered through " +
        j.warranty +
        " • " +
        articles["Warranty policy"]
      : "",
  ].join("\n");
  return (
    <article>
      <b>
        {j.status === "Requested"
          ? "Pending admin approval"
          : j.deliveredAt
            ? "Delivered"
            : j.status.startsWith("Out for ") && !j.trip?.accepted
              ? "Awaiting rider acceptance"
              : j.status}{" "}
        • {j.id}
      </b>
      <h3>
        {j.device} {j.model} · {j.storage}
      </h3>
      <p>
        Booked {new Date(j.authorized || j.history[0]?.at).toLocaleDateString()}<br/>{j.slot} PT · {j.method} · {j.issue}
      </p>
      {["Out for pickup", "Out for delivery"].includes(j.status) && (
        <LiveTrip j={j} offline={offline} />
      )}
      <p>{j.address} {j.description && <><br/>{j.description}</>}</p>
      {j.status.startsWith("Arrived") && (
        <p className="estimate">
          {j.rider} has arrived at {j.address}.
        </p>
      )}
      {j.finishBy &&
        ["Received", "Quoted", "Authorized", "Repairing"].includes(
          j.status,
        ) && (
          <p className="estimate">
            Estimated completion · {j.finishBy} PT ({j.daysToRepair}{" "}
            {j.daysToRepair === 1 ? "day" : "days"})
          </p>
        )}
      {j.status === "Received" && <p>Device received by FIXTRIX.</p>}
      {j.condition && <p>Condition · {j.condition}</p>}
      {j.photo && <img alt={`Inspection of ${j.model}`} src={j.photo} />}
      <p>
        {(j.quote ?? j.estimate) == null ? "Quote after inspection" : (j.quote ? "Quote $" : "Estimate $") + (j.quote ?? j.estimate)} · Paid $
        {paid.toFixed(2)}
      </p>
      {j.quote!=null&&<p>Balance ${Math.max(0,j.quote-paid).toFixed(2)} {j.estimate!=null&&<> / Initial estimate ${j.estimate}</>}</p>}
      {j.status==="Ready" && (j.delivery==="Requested"||(!j.delivery&&j.method==="Pickup")?<p>Return delivery awaiting dispatch</p>:<><p>{j.delivery==="Declined"?"Delivery declined. Contact the shop to arrange collection.":"Ready for collection."}</p><button onClick={()=>act("requestDelivery")}>Request delivery to {j.address}</button></>)}
      {j.status === "Quoted" && (
        <button onClick={() => act("approve", { quote: j.quote })}>
          Approve ${j.quote} and authorize repair
        </button>
      )}
      {shop.payments &&
        !["Requested", "Cancelled", "Rejected", "Completed"].includes(
          j.status,
        ) &&
        paid < (j.approved ? j.quote : Math.min(j.estimate, 25)) && (
          <button onClick={() => act("pay")}>
            {j.approved ? "Pay balance" : "Pay deposit"} $
            {((j.approved ? j.quote : Math.min(25, j.estimate)) - paid).toFixed(
              2,
            )}
          </button>
        )}
      {j.checkout && (
        <>
          <button onClick={() => act("sync")}>Refresh payment</button>
          <button className="soft" onClick={() => act("expire")}>
            Close unpaid checkout
          </button>
        </>
      )}
      {invoice && (
        <details>
          <summary>Invoice {invoice.number} ? {usd(invoice.totalCents)}</summary>
          <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{documentText}</pre>
          <a download={invoice.number + ".txt"} href={"data:text/plain;charset=utf-8," + encodeURIComponent(documentText)}>
            Download invoice
          </a>
        </details>
      )}
      <a
        download={j.id + ".txt"}
        href={"data:text/plain;charset=utf-8," + encodeURIComponent(receipts)}
      >
        Download {invoice ? "receipts" : j.quote ? "quote & receipts" : "estimate & receipts"}
        {j.warranty ? " + warranty through " + j.warranty : ""}
      </a>
      <details>
        <summary>Repair and payment history</summary>
        {j.history.map((h, i) => (
          <p key={i}>
            {new Date(h.at).toLocaleString()} · {h.event}
          </p>
        ))}
        {j.payments.map((p) => (
          <p key={p.id}>
            {p.at} · ${p.cents / 100}
          </p>
        ))}
      </details>
      {["Requested", "Confirmed"].includes(j.status) && (
        <details>
          <summary>Reschedule or cancel</summary>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              act("move", { slot: new FormData(e.target).get("slot") });
            }}
          >
            <Schedule slots={shop.slots} />
            <button>Request new time</button>
            <button
              type="button"
              className="soft"
              onClick={() =>
                confirm("Cancel appointment? Request any refund separately.") &&
                act("cancel")
              }
            >
              Cancel booking
            </button>
          </form>
        </details>
      )}
      <details>
        <summary>Support ({j.messages.length})</summary>
        {j.messages.map((m, i) => (
          <p key={i}>
            {m.from} · {m.text}
          </p>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            act("message", { text: e.target.text.value });
          }}
        >
          <input name="text" placeholder="Ask the team" required />
          <button>Send</button>
        </form>
      </details>
      {j.status === "Completed" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            act("review", { text: e.target.text.value });
          }}
        >
          <input name="text" required placeholder="Share a public review" />
          <button>Submit review</button>
        </form>
      )}
    </article>
  );
}
export function Portal({ store }) {
  const { shop, run } = store;
  const [query, set] = useState("");
  const jobs =
    shop.jobs?.filter((j) => j.id.includes(query.trim().toUpperCase())) || [];
  return (
    <section id="tracking" className="section-wrap fx portal">
      <h2>My repairs</h2>
      {jobs.some(
        (j) => j.id === new URLSearchParams(location.search).get("booked"),
      ) && (
        <p className="estimate" role="status">
          Request received. Your appointment is awaiting confirmation.
          {new URLSearchParams(location.search).get("checkout") === "retry" &&
            " Checkout could not open. Retry the deposit below without booking again."}
        </p>
      )}
      {!shop.email ? (
        <Login run={run} recovery={shop.pinRecovery} />
      ) : (
        <>
          <p>{shop.email}</p>
          {shop.guest && <p>Guest tracking stays in this browser for 30 days from your first booking. Save your repair ID before signing out.</p>}
          {!shop.staff && (
            <small>
              {store.offline
                ? "Updates paused · reconnecting"
                : "Automatic updates every 5 seconds"}
            </small>
          )}
          <button className="soft" onClick={() => run("logout")}>
            Sign out
          </button>{" "}
          <button onClick={() => run("state")}>Refresh</button>
          {shop.staff ? (
            <p>Staff session active.</p>
          ) : (
            <>
              <input
                aria-label="Repair ID"
                placeholder="Filter by repair ID"
                value={query}
                onChange={(e) => set(e.target.value)}
              />
              {jobs.length ? (
                jobs.map((j) => (
                  <Repair
                    key={j.id}
                    j={j}
                    shop={shop}
                    run={run}
                    offline={store.offline}
                  />
                ))
              ) : (
                <p>No matching appointments.</p>
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}
