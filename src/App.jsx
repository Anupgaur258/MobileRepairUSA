import { pages, pathFor, articlePath } from "./pages.js";
import { devices } from "./shop.js";
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BatteryCharging,
  CalendarDays,
  Check,
  Clock3,
  Ellipsis,
  Headphones,
  Home,
  Laptop,
  MapPin,
  Phone,
  Plus,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Tablet,
  Truck,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import "./App.css";

import { Booking, Portal } from "./Portal.jsx";
import { articles, useShop } from "./shop.js";
import "./marketing.js";
const serviceList = [
  {
    icon: Smartphone,
    title: "Phones",
    types: "iPhone & Android",
    copy: "Cracked glass, tired batteries, charging issues and more.",
    device: "iPhone",
  },
  {
    icon: Tablet,
    title: "Tablets",
    types: "iPad & Android tablets",
    copy: "Get your screen, battery or tablet back to its best.",
    device: "iPad",
  },
  {
    icon: Laptop,
    title: "Computers",
    types: "Mac & PC laptops",
    copy: "Hardware, software and performance, handled with care.",
    device: "Laptop",
  },
  {
    icon: Headphones,
    title: "More tech",
    types: "Everyday electronics",
    copy: "From consoles to wearables, tell us what needs fixing.",
    device: "Other device",
  },
];
const faqList = [
  [
    "How long will my repair take?",
    "Many phone screen and battery repairs are ready the same day. More complex repairs can take 1–3 business days. We will confirm timing after inspection.",
  ],
  [
    "Do you use quality replacement parts?",
    "We source quality-tested parts appropriate to your device and explain available options before any work begins. Your final estimate is approved by you first.",
  ],
  [
    "Is there a charge for diagnostics?",
    "The online estimate is free. If a repair needs hands-on diagnostics, we will tell you about any applicable fee before proceeding.",
  ],
  [
    "Do repairs include a warranty?",
    "Eligible repairs include a limited one-year workmanship and parts warranty. Coverage and exclusions are provided with your final repair authorization.",
  ],
];
const mainNav = [
  { id: "home", title: "Home", icon: Home },
  { id: "services", title: "Services", icon: Wrench },
  { id: "booking", title: "Book", icon: CalendarDays },
  { id: "tracking", title: "Track", icon: ScanLine },
];
const extraNav = [
  ["pricing", "Repair pricing"],
  ["pickup", "Pickup & drop-off"],
  ["about", "About FIXTRIX"],
  ["faq", "FAQ"],
  ["blog", "Blog"],
  ["contact", "Contact"],
  ["policies", "Policies"],
];
function Brand() {
  return (
    <a className="brand" href="/" aria-label="FIXTRIX home">
      <span className="brand-mark">
        <Wrench size={16} strokeWidth={2.2} />
      </span>
      <span>
        FIXTRI<span className="brand-x">X</span>
      </span>
    </a>
  );
}

const slug = location.pathname.replace(/^\/|\/$/g, "") || "home";
const page = Object.hasOwn(pages, slug) ? slug : "missing";
const params = new URLSearchParams(location.search);
const selected = params.get("device");
document.title = (pages[page] || "Page not found") + " | FIXTRIX";
function App() {
  function navigate(id, options) {
    location.assign(
      pathFor(id) + (options ? "?" + new URLSearchParams(options) : ""),
    );
  }
  const [device, setDevice] = useState(
    Object.hasOwn(devices, selected) ? selected : "iPhone",
  );
  const store = useShop(),
    [service, setService] = useState(params.get("service") || "");
  const studio = store.shop.studio;
  const phone = studio?.phone || import.meta.env.VITE_PHONE;
  const contactEmail = studio?.email || import.meta.env.VITE_EMAIL;
  const instagram = studio?.instagram || import.meta.env.VITE_INSTAGRAM;
  const address = studio?.address || "Tacoma, Washington";
  const [openFaq, setOpenFaq] = useState(0);
  const [showMore, setShowMore] = useState(false);
  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="open-dot" /> Tacoma’s neighborhood repair studio <i />{" "}
        <a href={phone ? "tel:" + phone : "/tracking"}>
          {phone || "My repairs"}
        </a>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav">
            <a href="/services">Services</a>
            <a href="/pricing">Pricing</a>
            <a href="/about">About</a>
            <a href="/faq">FAQ</a>
            <a href="/pickup">Pickup</a>
          </nav>
          <div className="header-actions">
            <a
              className="header-phone"
              href={phone ? "tel:" + phone : "/tracking"}
            >
              <Phone size={15} /> {phone || "My repairs"}
            </a>
            <button
              className="button button-dark"
              onClick={() => navigate("booking")}
            >
              Book a repair <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </header>

      <main>
        {page !== "home" && (
          <div className="section-wrap page-heading">
            <a href="/">Home</a> / <h1>{pages[page] || "Page not found"}</h1>
          </div>
        )}
        {page === "home" && (
          <>
            <section className="hero section-wrap" id="home">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="eyebrow-rule" /> REPAIR, MADE RIGHT IN TACOMA
                </div>
                <h1>
                  Fixed fast.
                  <br />
                  Fixed <span>right.</span>
                </h1>
                <p className="hero-intro">
                  Thoughtful repairs for the devices you depend on. Expert
                  hands, honest estimates, and your day back on track.
                </p>
                <div className="hero-actions">
                  <button
                    className="button button-blue"
                    onClick={() => navigate("booking")}
                  >
                    Book your repair <ArrowRight size={17} />
                  </button>
                  <button
                    className="text-link"
                    onClick={() => navigate("pricing")}
                  >
                    Explore repair pricing <ArrowDownRight size={16} />
                  </button>
                </div>
                <div className="hero-proof">
                  <ShieldCheck color="/1769ff" /> Approve your quote before work
                  begins.
                </div>
              </div>
              <div className="hero-visual">
                <img
                  src="/precision.svg"
                  alt="A modern smartphone, ready for a careful repair"
                />
                <div className="hero-image-caption">
                  <span>
                    <Zap size={16} />
                  </span>
                  <b>
                    Careful by design
                    <small>Quality parts. Skilled hands.</small>
                  </b>
                  <ArrowUpRight size={17} />
                </div>
                <div className="hero-stamp">
                  <b>
                    LOCAL
                    <br />
                    REPAIR
                  </b>
                  <span>✳</span>
                  <small>TACOMA, WA</small>
                </div>
              </div>
              <div className="hero-bottomline">
                <span>01 / YOUR LOCAL DEVICE EXPERTS</span>
                <a href="/services">
                  Explore services <ArrowRight size={14} />
                </a>
                <span>47.2529° N &nbsp; 122.4443° W</span>
              </div>
            </section>

            <section className="trust-strip">
              <div>
                <ShieldCheck size={18} /> one-year repair warranty
              </div>
              <i />
              <div>
                <Clock3 size={18} /> Same-day options
              </div>
              <i />
              <div>
                <BadgeCheck size={18} /> Upfront estimates
              </div>
              <i />
              <div>
                <MapPin size={18} /> Proudly Tacoma, WA
              </div>
            </section>
          </>
        )}
        {page === "services" && (
          <>
            <section className="services-section" id="services">
              <div className="section-wrap">
                <div className="section-heading heading-light">
                  <div>
                    <div className="eyebrow eyebrow-blue">
                      <span className="eyebrow-rule" /> WHAT WE BRING BACK
                    </div>
                    <h2>
                      One good repair
                      <br />
                      changes everything.
                    </h2>
                  </div>
                  <p>
                    From a pocket-sized fix to a workday-saving recovery, your
                    devices are in thoughtful hands.
                  </p>
                </div>
                <div className="service-grid">
                  {serviceList.map(
                    (
                      { icon: Icon, title, types, copy, device: target },
                      index,
                    ) => (
                      <article className="service-item" key={title}>
                        <div className="service-topline">
                          <span>0{index + 1}</span>
                          <Icon size={22} strokeWidth={1.7} />
                        </div>
                        <h3>{title}</h3>
                        <span className="service-detail">{types}</span>
                        <p>{copy}</p>
                        <button
                          className="circle-link"
                          aria-label={`Book ${title.toLowerCase()} repair`}
                          onClick={() => {
                            navigate("booking", { device: target });
                          }}
                        >
                          <ArrowUpRight size={17} />
                        </button>
                      </article>
                    ),
                  )}
                </div>
                <div className="service-footer">
                  <span>
                    Not sure what’s wrong? We’ll help you figure it out.
                  </span>
                  <button
                    className="light-link"
                    onClick={() => navigate("contact")}
                  >
                    Talk to a technician <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </section>

            <section className="process-section section-wrap">
              <div className="process-heading">
                <div className="eyebrow">
                  <span className="eyebrow-rule" /> SIMPLE FROM THE START
                </div>
                <h2>
                  Easy as <span>one, two, done.</span>
                </h2>
              </div>
              <div className="process-steps">
                <article>
                  <span className="step-number">01</span>
                  <div className="step-icon">
                    <CalendarDays size={21} />
                  </div>
                  <h3>Pick your moment</h3>
                  <p>
                    Choose your device, tell us what’s up, and find a time that
                    works.
                  </p>
                </article>
                <article>
                  <span className="step-number">02</span>
                  <div className="step-icon">
                    <Wrench size={21} />
                  </div>
                  <h3>We make it right</h3>
                  <p>
                    Our technicians inspect your device and confirm the final
                    quote before work begins.
                  </p>
                </article>
                <article>
                  <span className="step-number">03</span>
                  <div className="step-icon">
                    <Check size={21} />
                  </div>
                  <h3>Back in your hands</h3>
                  <p>
                    Collect your repaired device with a clear warranty and care
                    guidance.
                  </p>
                </article>
              </div>
            </section>
          </>
        )}
        {page === "pricing" && (
          <section className="pricing-section" id="pricing">
            <div className="section-wrap pricing-layout">
              <div className="pricing-copy">
                <div className="eyebrow">
                  <span className="eyebrow-rule" /> NO SURPRISES, EVER
                </div>
                <h2>
                  Clear prices.
                  <br />
                  <span>Calm minds.</span>
                </h2>
                <p>
                  Every device is a little different. Start with a guide price,
                  then we’ll confirm your exact repair before we begin.
                </p>
                <button
                  className="button button-dark"
                  onClick={() => navigate("booking")}
                >
                  Get your estimate <ArrowRight size={16} />
                </button>
                <small>Final price confirmed after inspection.</small>
              </div>
              <div className="price-list">
                <div className="price-list-head">
                  <span>POPULAR REPAIRS</span>
                  <span>FROM</span>
                </div>
                {store.shop.services.map((s) => (
                  <button
                    className="catalog"
                    key={s.id}
                    onClick={() => navigate("booking", { service: s.id })}
                  >
                    {s.image && <img src={s.image} alt="" />}
                    <span>
                      {s.title}
                      <small>{s.description}</small>
                    </span>
                    <b>${s.amount}</b>
                    <ArrowUpRight size={16} />
                  </button>
                ))}
                <div className="price-note">
                  <Zap size={15} />
                  <p>
                    Free estimate online. No work starts without your approval.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
        {page === "pickup" && (
          <section className="pickup-section section-wrap" id="pickup">
            <div className="pickup-visual">
              <img
                src="https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1100&q=85"
                alt="A welcoming, light-filled local workspace"
              />
              <div className="pickup-location">
                <MapPin size={16} /> YOUR TACOMA REPAIR STUDIO
              </div>
            </div>
            <div className="pickup-copy">
              <div className="eyebrow">
                <span className="eyebrow-rule" /> REPAIR ON YOUR TERMS
              </div>
              <h2>
                Drop by. Or let us <span>come to you.</span>
              </h2>
              <p>
                Bring your device to our Tacoma studio, or ask about local
                pickup and drop-off. We’ll confirm availability and any delivery
                fee before you book.
              </p>
              <div className="pickup-options">
                <div>
                  <MapPin size={18} />
                  <span>
                    <b>In-store</b>
                    <small>{address}</small>
                  </span>
                  <Check size={16} />
                </div>
                <div>
                  <Truck size={18} />
                  <span>
                    <b>Local pickup</b>
                    <small>Availability confirmed by our team</small>
                  </span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
              <button className="text-link" onClick={() => navigate("booking")}>
                See available times <ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}
        {page === "booking" && (
          <section className="booking-section" id="booking">
            <div className="section-wrap booking-wrap">
              <div className="booking-intro">
                <div className="eyebrow eyebrow-blue">
                  <span className="eyebrow-rule" /> LET’S GET YOU BACK TO IT
                </div>
                <h2>
                  Make room for
                  <br />
                  <span>the fix.</span>
                </h2>
                <p>
                  A few details are all we need to get started. Your estimate is
                  a guide; we’ll confirm the final price before any repair.
                </p>
                <div className="booking-assurance">
                  <ShieldCheck size={18} /> No charge to request an appointment
                </div>
                <div className="booking-side-note">
                  <span>NEED A HAND?</span>
                  <a href={phone ? "tel:" + phone : "/tracking"}>
                    {phone || "Customer portal"} <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <Booking
                store={store}
                device={device}
                setDevice={setDevice}
                service={service}
                setService={setService}
              />
            </div>
          </section>
        )}
        {page === "tracking" && <Portal store={store} />}
        {page === "about" && (
          <section className="about-section" id="about">
            <div className="section-wrap about-wrap">
              <div className="about-mark">
                <Plus size={42} strokeWidth={2.6} />
                <span>
                  FIXTRIX
                  <br />
                  TACOMA
                </span>
              </div>
              <div className="about-copy">
                <div className="eyebrow eyebrow-blue">
                  <span className="eyebrow-rule" /> BUILT AROUND YOUR EVERYDAY
                </div>
                <h2>
                  Good service should feel <span>human.</span>
                </h2>
                <p>
                  We’re a local Tacoma repair studio with a simple belief:
                  technology should work for people, and a great repair should
                  feel easy. We explain what’s happening, keep your data and
                  time in mind, and never start work without your go-ahead.
                </p>
                <div className="about-signoff">
                  Local expertise. Neighborly care.
                </div>
              </div>
              <div className="about-aside">
                INDEPENDENTLY
                <br />
                MINDED. LOCALLY
                <br />
                ROOTED.
                <ArrowDownRight size={22} />
              </div>
            </div>
          </section>
        )}
        {page === "home" && store.shop.reviews.length > 0 && (
          <section className="section-wrap review-section">
            <h2>From our customers</h2>
            <div className="review-grid">
              {store.shop.reviews.map((r, i) => (
                <article key={i}>
                  <p>{r}</p>Verified repair
                </article>
              ))}
            </div>
          </section>
        )}
        {page === "faq" && (
          <section className="faq-section" id="faq">
            <div className="section-wrap faq-wrap">
              <div className="faq-heading">
                <div className="eyebrow">
                  <span className="eyebrow-rule" /> THE HELPFUL DETAILS
                </div>
                <h2>
                  Good questions.
                  <br />
                  <span>Straight answers.</span>
                </h2>
                <p>
                  Still wondering about something? Our local team is just a call
                  away.
                </p>
                <a href={phone ? "tel:" + phone : "/tracking"}>
                  {phone || "Customer portal"} <ArrowUpRight size={15} />
                </a>
              </div>
              <div className="faq-list">
                {faqList.map(([question, answer], index) => (
                  <article
                    className={openFaq === index ? "open" : ""}
                    key={question}
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                      aria-expanded={openFaq === index}
                    >
                      <span>{question}</span>
                      <span>
                        {openFaq === index ? (
                          <X size={15} />
                        ) : (
                          <Plus size={16} />
                        )}
                      </span>
                    </button>
                    {openFaq === index && <p>{answer}</p>}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
        {page === "blog" && (
          <section className="journal-section section-wrap" id="blog">
            <div className="journal-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-rule" /> THE FIXTRIX FIELD NOTES
                </div>
                <h2>
                  A little tech <span>know-how.</span>
                </h2>
              </div>
            </div>
            <div className="journal-grid">
              {[
                [
                  BatteryCharging,
                  "DEVICE CARE / 04 MIN",
                  "Is it time for a new battery? Here’s what to look for.",
                  "Battery care guide",
                  "art-blue",
                ],
                [
                  ShieldCheck,
                  "REPAIR NOTES / 03 MIN",
                  "What happens to your data during a device repair?",
                  "Device data guide",
                  "art-light",
                ],
                [
                  Zap,
                  "LOCAL LIFE / 05 MIN",
                  "A Tacoma guide to making your tech last a little longer.",
                  "Make your tech last",
                  "art-dark",
                ],
              ].map(([Icon, meta, title, story, art]) => (
                <article key={title}>
                  <div className={`journal-art ${art}`}>
                    <Icon size={34} />
                    <span>{meta}</span>
                  </div>
                  <small>{meta.replace(" / ", " · ")}</small>
                  <h3>{title}</h3>
                  <button
                    className="journal-link"
                    onClick={() => location.assign(articlePath(story))}
                  >
                    Read the story <ArrowUpRight size={15} />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
        {page === "contact" && (
          <section className="contact-section" id="contact">
            <div className="section-wrap contact-wrap">
              <div>
                <div className="eyebrow eyebrow-blue">
                  <span className="eyebrow-rule" /> RIGHT HERE IN TACOMA
                </div>
                <h2>
                  We’re here when
                  <br />
                  tech gets <span>tricky.</span>
                </h2>
              </div>
              <div className="contact-details">
                <a href={phone ? "tel:" + phone : "/tracking"}>
                  <span>
                    <Phone size={17} />
                  </span>
                  <b>{phone || "My repairs"}</b>
                  <ArrowUpRight size={16} />
                </a>
                {contactEmail && (
                  <a href={"mailto:" + contactEmail}>
                    {contactEmail}
                    <ArrowUpRight size={16} />
                  </a>
                )}
                <a
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(address)
                  }
                >
                  <span>
                    <MapPin size={17} />
                  </span>
                  <b>{address}</b>
                  <ArrowUpRight size={16} />
                </a>
                <p>
                  <Clock3 size={15} />{" "}
                  {studio &&
                    studio.days
                      .map(
                        (d) =>
                          ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d],
                      )
                      .join(", ")}{" "}
                  {studio && studio.start + ":00–" + studio.end + ":00 PT"} · By
                  appointment
                </p>
                <button
                  className="button button-blue"
                  onClick={() => navigate("booking")}
                >
                  Find your appointment <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </section>
        )}
        {page === "policies" && (
          <div className="section-wrap reading">
            {["privacy", "terms", "refund", "warranty"].map((id) => (
              <a key={id} href={pathFor(id)}>
                {pages[id]} →
              </a>
            ))}
          </div>
        )}
        {articles[pages[page]] && (
          <article className="section-wrap reading">
            <p>{articles[pages[page]]}</p>
            <a href={page.startsWith("blog/") ? "/blog" : "/policies"}>
              ← {page.startsWith("blog/") ? "All stories" : "All policies"}
            </a>
            <a href="/contact">Contact us →</a>
          </article>
        )}
      </main>

      <footer className="site-footer" id="policies">
        <div className="section-wrap">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand />
              <p>
                Thoughtful device repair
                <br />
                for Tacoma and nearby.
              </p>
              <a
                href={instagram || "/contact"}
                target="_blank"
                rel="noreferrer"
              >
                {instagram ? "Instagram" : "Contact us"}{" "}
                <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="footer-col">
              <b>EXPLORE</b>
              <button onClick={() => navigate("services")}>Our services</button>
              <button onClick={() => navigate("pricing")}>
                Repair pricing
              </button>
              <button onClick={() => navigate("pickup")}>
                Pickup & drop-off
              </button>
              <button onClick={() => navigate("blog")}>Blog</button>
            </div>
            <div className="footer-col">
              <b>WE’RE HERE</b>
              <button onClick={() => navigate("about")}>About FIXTRIX</button>
              <button onClick={() => navigate("faq")}>FAQ</button>
              <button onClick={() => navigate("contact")}>Contact</button>
              <button onClick={() => navigate("tracking")}>
                Track a repair
              </button>
            </div>
            <div className="footer-col">
              <b>THE DETAILS</b>
              {[
                "Privacy policy",
                "Terms & conditions",
                "Refund policy",
                "Warranty policy",
              ].map((title) => (
                <button
                  key={title}
                  onClick={() => location.assign(articlePath(title))}
                >
                  {title}
                </button>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 FIXTRIX REPAIR STUDIO. TACOMA, WA.</span>
            <span>MADE FOR THE THINGS THAT KEEP YOU GOING.</span>
            <a href="/">Home ↑</a>
          </div>
        </div>
      </footer>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {mainNav.map(({ id, title, icon: Icon }) => (
          <button key={id} onClick={() => navigate(id)}>
            <Icon size={19} />
            <span>{title}</span>
          </button>
        ))}
        <button
          className={showMore ? "active" : ""}
          onClick={() => setShowMore(!showMore)}
          aria-expanded={showMore}
        >
          <Ellipsis size={20} />
          <span>More</span>
        </button>
      </nav>
      {showMore && (
        <>
          <button
            className="sheet-backdrop"
            aria-label="Close menu"
            onClick={() => setShowMore(false)}
          />
          <div className="more-sheet">
            <div className="sheet-handle" />
            <div className="sheet-heading">
              <span>Explore FIXTRIX</span>
              <button
                onClick={() => setShowMore(false)}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <div className="more-grid">
              {extraNav.map(([id, title]) => (
                <button key={id} onClick={() => navigate(id)}>
                  {title}
                  <ArrowUpRight size={15} />
                </button>
              ))}
            </div>
            <a
              className="sheet-call"
              href={phone ? "tel:" + phone : "/tracking"}
            >
              <Phone size={15} /> {phone ? "Call us" : "Customer portal"}{" "}
              <span>{phone || "My repairs"}</span>
            </a>
          </div>
        </>
      )}
      {store.notice && (
        <button className="toast" role="status" onClick={() => store.say("")}>
          {store.notice} ×
        </button>
      )}
    </div>
  );
}

export default App;
