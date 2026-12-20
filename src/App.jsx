import { useState } from "react";
import {
	ArrowDownRight,
	ArrowRight,
	ArrowUpRight,
	BadgeCheck,
	BatteryCharging,
	CalendarDays,
	Check,
	ChevronDown,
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
	Star,
	Tablet,
	Truck,
	Wrench,
	X,
	Zap,
} from "lucide-react";
import "./App.css";

const repairMenu = {
	iPhone: [
		["Screen replacement", 149],
		["Battery replacement", 89],
		["Charging port", 119],
		["Back glass", 179],
	],
	Android: [
		["Screen replacement", 159],
		["Battery replacement", 99],
		["Charging port", 119],
		["Camera repair", 109],
	],
	iPad: [
		["Screen replacement", 199],
		["Battery replacement", 129],
		["Charging port", 139],
		["Software support", 69],
	],
	Laptop: [
		["Screen replacement", 249],
		["Battery replacement", 149],
		["Charging port", 139],
		["Diagnostics", 49],
	],
	"Other device": [
		["Diagnostics", 49],
		["Battery replacement", 89],
		["Charging port", 99],
		["Other repair", 79],
	],
};
const deviceModels = {
	iPhone: ["iPhone 16", "iPhone 15", "iPhone 14", "iPhone 13", "Other iPhone"],
	Android: [
		"Samsung Galaxy S series",
		"Samsung Galaxy A series",
		"Google Pixel",
		"Other Android",
	],
	iPad: ["iPad Pro", "iPad Air", "iPad mini", "iPad"],
	Laptop: ["MacBook", "Windows laptop", "Chromebook", "Other laptop"],
	"Other device": ["Apple Watch", "Game console", "Headphones", "Other device"],
};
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
		"Eligible repairs include a limited 90-day workmanship and parts warranty. Coverage and exclusions are provided with your final repair authorization.",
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
	["journal", "Journal"],
	["contact", "Contact"],
	["policies", "Policies"],
];
const dates = Array.from({ length: 5 }, (_, index) => {
	const date = new Date();
	date.setDate(date.getDate() + index + 1);
	return {
		value: date.toISOString().slice(0, 10),
		day: date.toLocaleDateString("en-US", { weekday: "short" }),
		label: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
	};
});
const times = [
	"9:30 AM",
	"10:30 AM",
	"12:00 PM",
	"1:30 PM",
	"3:00 PM",
	"4:30 PM",
];

function bookingsFromStorage() {
	try {
		return JSON.parse(localStorage.getItem("fixtrix-bookings") || "[]");
	} catch {
		return [];
	}
}

function Brand() {
	return (
		<a className='brand' href='#home' aria-label='FIXTRIX home'>
			<span className='brand-mark'>
				<Wrench size={16} strokeWidth={2.2} />
			</span>
			<span>
				FIXTRI<span className='brand-x'>X</span>
			</span>
		</a>
	);
}

function App() {
	const [device, setDevice] = useState("iPhone");
	const [model, setModel] = useState(deviceModels.iPhone[0]);
	const [issue, setIssue] = useState(repairMenu.iPhone[0][0]);
	const [day, setDay] = useState(dates[0].value);
	const [time, setTime] = useState("");
	const [handoff, setHandoff] = useState("In-store");
	const [booking, setBooking] = useState(null);
	const [bookingError, setBookingError] = useState("");
	const [trackingCode, setTrackingCode] = useState("");
	const [tracked, setTracked] = useState(null);
	const [trackingError, setTrackingError] = useState("");
	const [openFaq, setOpenFaq] = useState(0);
	const [showMore, setShowMore] = useState(false);
	const [policy, setPolicy] = useState("");
	const repair =
		repairMenu[device].find(([name]) => name === issue) ||
		repairMenu[device][0];

	function chooseDevice(event) {
		const next = event.target.value;
		setDevice(next);
		setModel(deviceModels[next][0]);
		setIssue(repairMenu[next][0][0]);
	}
	function navigate(id) {
		setShowMore(false);
		document
			.getElementById(id)
			?.scrollIntoView({ behavior: "smooth", block: "start" });
	}
	function requestBooking(event) {
		event.preventDefault();
		if (!time) {
			setBookingError("Choose an appointment time to continue.");
			return;
		}
		const form = new FormData(event.currentTarget);
		const request = {
			repairId: `FX-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
			customer: form.get("customer"),
			email: form.get("email"),
			phone: form.get("phone"),
			device,
			model,
			issue,
			estimate: repair[1],
			appointment: `${day} at ${time}`,
			handoff,
			status: "Appointment requested",
			createdAt: new Date().toISOString(),
		};
		localStorage.setItem(
			"fixtrix-bookings",
			JSON.stringify([request, ...bookingsFromStorage()]),
		);
		setBooking(request);
		setBookingError("");
	}
	function lookupRepair(event) {
		event.preventDefault();
		const result = bookingsFromStorage().find(
			(item) =>
				item.repairId.toLowerCase() === trackingCode.trim().toLowerCase(),
		);
		setTracked(result || null);
		setTrackingError(
			result
				? ""
				: "We couldn’t find that repair ID in this browser. Check the code or contact our Tacoma team.",
		);
	}

	return (
		<div className='site-shell'>
			<div className='announcement'>
				<span className='open-dot' /> Tacoma’s neighborhood repair studio <i />{" "}
				<a href='tel:+12535550148'>(253) 555-0148</a>
			</div>
			<header className='site-header'>
				<div className='header-inner'>
					<Brand />
					<nav className='desktop-nav'>
						<a href='#services'>Services</a>
						<a href='#pricing'>Pricing</a>
						<a href='#about'>About</a>
						<a href='#faq'>FAQ</a>
					</nav>
					<div className='header-actions'>
						<a className='header-phone' href='tel:+12535550148'>
							<Phone size={15} /> (253) 555-0148
						</a>
						<button
							className='button button-dark'
							onClick={() => navigate("booking")}>
							Book a repair <ArrowUpRight size={16} />
						</button>
					</div>
				</div>
			</header>

			<main>
				<section className='hero section-wrap' id='home'>
					<div className='hero-copy'>
						<div className='eyebrow'>
							<span className='eyebrow-rule' /> REPAIR, MADE RIGHT IN TACOMA
						</div>
						<h1>
							Fixed fast.
							<br />
							Fixed <span>right.</span>
						</h1>
						<p className='hero-intro'>
							Thoughtful repairs for the devices you depend on. Expert hands,
							honest estimates, and your day back on track.
						</p>
						<div className='hero-actions'>
							<button
								className='button button-blue'
								onClick={() => navigate("booking")}>
								Book your repair <ArrowRight size={17} />
							</button>
							<button className='text-link' onClick={() => navigate("pricing")}>
								Explore repair pricing <ArrowDownRight size={16} />
							</button>
						</div>
						<div className='hero-proof'>
							<div className='proof-avatars'>
								<span>J</span>
								<span>M</span>
								<span>A</span>
								<span>+</span>
							</div>
							<div>
								<div className='proof-stars'>
									★★★★★ <b>4.9</b>
								</div>
								<small>Loved by your Tacoma neighbors</small>
							</div>
						</div>
					</div>
					<div className='hero-visual'>
						<img
							src='https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1500&q=88'
							alt='A modern smartphone, ready for a careful repair'
						/>
						<div className='hero-image-caption'>
							<span>
								<Zap size={16} />
							</span>
							<b>
								Careful by design<small>Quality parts. Skilled hands.</small>
							</b>
							<ArrowUpRight size={17} />
						</div>
						<div className='hero-stamp'>
							<b>
								LOCAL
								<br />
								REPAIR
							</b>
							<span>✳</span>
							<small>TACOMA, WA</small>
						</div>
					</div>
					<div className='hero-bottomline'>
						<span>01 / YOUR LOCAL DEVICE EXPERTS</span>
						<a href='#services'>
							Scroll to explore <ChevronDown size={14} />
						</a>
						<span>47.2529° N &nbsp; 122.4443° W</span>
					</div>
				</section>

				<section className='trust-strip'>
					<div>
						<ShieldCheck size={18} /> 90-day repair warranty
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

				<section className='services-section' id='services'>
					<div className='section-wrap'>
						<div className='section-heading heading-light'>
							<div>
								<div className='eyebrow eyebrow-blue'>
									<span className='eyebrow-rule' /> WHAT WE BRING BACK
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
						<div className='service-grid'>
							{serviceList.map(
								({ icon: Icon, title, types, copy, device: target }, index) => (
									<article className='service-item' key={title}>
										<div className='service-topline'>
											<span>0{index + 1}</span>
											<Icon size={22} strokeWidth={1.7} />
										</div>
										<h3>{title}</h3>
										<span className='service-detail'>{types}</span>
										<p>{copy}</p>
										<button
											className='circle-link'
											aria-label={`Book ${title.toLowerCase()} repair`}
											onClick={() => {
												chooseDevice({ target: { value: target } });
												navigate("booking");
											}}>
											<ArrowUpRight size={17} />
										</button>
									</article>
								),
							)}
						</div>
						<div className='service-footer'>
							<span>Not sure what’s wrong? We’ll help you figure it out.</span>
							<button
								className='light-link'
								onClick={() => navigate("contact")}>
								Talk to a technician <ArrowRight size={15} />
							</button>
						</div>
					</div>
				</section>

				<section className='process-section section-wrap'>
					<div className='process-heading'>
						<div className='eyebrow'>
							<span className='eyebrow-rule' /> SIMPLE FROM THE START
						</div>
						<h2>
							Easy as <span>one, two, done.</span>
						</h2>
					</div>
					<div className='process-steps'>
						<article>
							<span className='step-number'>01</span>
							<div className='step-icon'>
								<CalendarDays size={21} />
							</div>
							<h3>Pick your moment</h3>
							<p>
								Choose your device, tell us what’s up, and find a time that
								works.
							</p>
						</article>
						<article>
							<span className='step-number'>02</span>
							<div className='step-icon'>
								<Wrench size={21} />
							</div>
							<h3>We make it right</h3>
							<p>
								Our technicians inspect your device and confirm the final quote
								before work begins.
							</p>
						</article>
						<article>
							<span className='step-number'>03</span>
							<div className='step-icon'>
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

				<section className='pricing-section' id='pricing'>
					<div className='section-wrap pricing-layout'>
						<div className='pricing-copy'>
							<div className='eyebrow'>
								<span className='eyebrow-rule' /> NO SURPRISES, EVER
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
								className='button button-dark'
								onClick={() => navigate("booking")}>
								Get your estimate <ArrowRight size={16} />
							</button>
							<small>Final price confirmed after inspection.</small>
						</div>
						<div className='price-list'>
							<div className='price-list-head'>
								<span>POPULAR REPAIRS</span>
								<span>FROM</span>
							</div>
							{[
								["Phone screen repair", "$149"],
								["Phone battery replacement", "$89"],
								["Tablet screen repair", "$199"],
								["Laptop diagnostics", "$49"],
							].map(([label, price]) => (
								<div className='price-row' key={label}>
									<span>{label}</span>
									<b>{price}</b>
									<ArrowUpRight size={15} />
								</div>
							))}
							<div className='price-note'>
								<Zap size={15} />
								<p>
									Free estimate online. No work starts without your approval.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className='pickup-section section-wrap' id='pickup'>
					<div className='pickup-visual'>
						<img
							src='https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1100&q=85'
							alt='A welcoming, light-filled local workspace'
						/>
						<div className='pickup-location'>
							<MapPin size={16} /> YOUR TACOMA REPAIR STUDIO
						</div>
					</div>
					<div className='pickup-copy'>
						<div className='eyebrow'>
							<span className='eyebrow-rule' /> REPAIR ON YOUR TERMS
						</div>
						<h2>
							Drop by. Or let us <span>come to you.</span>
						</h2>
						<p>
							Bring your device to our Tacoma studio, or ask about local pickup
							and drop-off. We’ll confirm availability and any delivery fee
							before you book.
						</p>
						<div className='pickup-options'>
							<div>
								<MapPin size={18} />
								<span>
									<b>In-store</b>
									<small>Visit our Tacoma studio</small>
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
						<button className='text-link' onClick={() => navigate("booking")}>
							See available times <ArrowRight size={16} />
						</button>
					</div>
				</section>

				<section className='booking-section' id='booking'>
					<div className='section-wrap booking-wrap'>
						<div className='booking-intro'>
							<div className='eyebrow eyebrow-blue'>
								<span className='eyebrow-rule' /> LET’S GET YOU BACK TO IT
							</div>
							<h2>
								Make room for
								<br />
								<span>the fix.</span>
							</h2>
							<p>
								A few details are all we need to get started. Your estimate is a
								guide; we’ll confirm the final price before any repair.
							</p>
							<div className='booking-assurance'>
								<ShieldCheck size={18} /> No charge to request an appointment
							</div>
							<div className='booking-side-note'>
								<span>NEED A HAND?</span>
								<a href='tel:+12535550148'>
									Call (253) 555-0148 <ArrowUpRight size={14} />
								</a>
							</div>
						</div>
						<form className='booking-form' onSubmit={requestBooking}>
							{booking ? (
								<div className='booking-success'>
									<span className='success-check'>
										<Check size={20} />
									</span>
									<div>
										<b>Request received, {booking.customer.split(" ")[0]}.</b>
										<p>
											Your repair ID is <strong>{booking.repairId}</strong>.
											We’ll confirm your appointment by email or phone. Keep
											this ID to track your repair.
										</p>
										<button
											type='button'
											className='text-link'
											onClick={() => {
												setTrackingCode(booking.repairId);
												navigate("tracking");
											}}>
											Track this repair <ArrowRight size={15} />
										</button>
									</div>
									<button
										className='close-notice'
										type='button'
										aria-label='Close confirmation'
										onClick={() => setBooking(null)}>
										<X size={17} />
									</button>
								</div>
							) : (
								<>
									<div className='form-title'>
										<span>01</span>
										<div>
											<h3>Tell us what needs fixing</h3>
											<p>We’ll prepare a helpful starting estimate.</p>
										</div>
										<small>
											<ShieldCheck size={15} /> PRIVATE
										</small>
									</div>
									<div className='form-row'>
										<label>
											Device type
											<select value={device} onChange={chooseDevice}>
												{Object.keys(repairMenu).map((name) => (
													<option key={name}>{name}</option>
												))}
											</select>
										</label>
										<label>
											Model
											<select
												value={model}
												onChange={(event) => setModel(event.target.value)}>
												{deviceModels[device].map((name) => (
													<option key={name}>{name}</option>
												))}
											</select>
										</label>
									</div>
									<div className='form-row'>
										<label className='full-label'>
											What’s the issue?
											<select
												value={issue}
												onChange={(event) => setIssue(event.target.value)}>
												{repairMenu[device].map(([name]) => (
													<option key={name}>{name}</option>
												))}
											</select>
										</label>
									</div>
									<div className='estimate-bar'>
										<span>
											<Zap size={15} /> Starting estimate
										</span>
										<b>
											${repair[1]}
											<small>+</small>
										</b>
									</div>
									<div className='form-title appointment-title'>
										<span>02</span>
										<div>
											<h3>Choose a day & time</h3>
											<p>Appointments are confirmed by our team.</p>
										</div>
									</div>
									<div className='date-grid'>
										{dates.map((item) => (
											<button
												type='button'
												className={day === item.value ? "selected" : ""}
												onClick={() => setDay(item.value)}
												key={item.value}>
												<small>{item.day}</small>
												<b>{item.label.split(" ")[1]}</b>
												<span>{item.label.split(" ")[0]}</span>
											</button>
										))}
									</div>
									<div className='slot-grid'>
										{times.map((item) => (
											<button
												type='button'
												className={time === item ? "selected" : ""}
												onClick={() => {
													setTime(item);
													setBookingError("");
												}}
												key={item}>
												{item}
											</button>
										))}
									</div>
									<div className='service-toggle'>
										{[
											["In-store", MapPin],
											["Local pickup", Truck],
										].map(([label, Icon]) => (
											<button
												type='button'
												className={handoff === label ? "selected" : ""}
												onClick={() => setHandoff(label)}
												key={label}>
												<Icon size={16} /> {label}
											</button>
										))}
									</div>
									<div className='form-title customer-title'>
										<span>03</span>
										<div>
											<h3>Your details</h3>
											<p>So we can confirm the appointment.</p>
										</div>
									</div>
									<div className='form-row'>
										<label>
											Your name
											<input
												name='customer'
												placeholder='Alex Morgan'
												required
											/>
										</label>
										<label>
											Email address
											<input
												name='email'
												type='email'
												placeholder='alex@email.com'
												required
											/>
										</label>
									</div>
									<div className='form-row'>
										<label className='full-label'>
											Phone number
											<input
												name='phone'
												type='tel'
												placeholder='(253) 555-0123'
												required
											/>
										</label>
									</div>
									{bookingError && <p className='form-error'>{bookingError}</p>}
									<div className='booking-submit-row'>
										<span>
											By requesting, you agree to our{" "}
											<button
												type='button'
												className='inline-link'
												onClick={() => setPolicy("Terms & Conditions")}>
												booking terms
											</button>
											.
										</span>
										<button className='button button-blue' type='submit'>
											Request appointment <ArrowRight size={16} />
										</button>
									</div>
								</>
							)}
						</form>
					</div>
				</section>

				<section className='tracking-section section-wrap' id='tracking'>
					<div className='tracking-copy'>
						<div className='eyebrow'>
							<span className='eyebrow-rule' /> YOUR REPAIR, IN THE LOOP
						</div>
						<h2>Wondering how it’s going?</h2>
						<p>
							Enter the repair ID from your appointment confirmation to check
							its latest update.
						</p>
						<form className='track-form' onSubmit={lookupRepair}>
							<label className='sr-only' htmlFor='repair-id'>
								Repair ID
							</label>
							<span>
								<ScanLine size={17} />
								<input
									id='repair-id'
									value={trackingCode}
									onChange={(event) => setTrackingCode(event.target.value)}
									placeholder='e.g. FX-A1B2C3'
									required
								/>
							</span>
							<button className='button button-dark' type='submit'>
								Track repair <ArrowRight size={16} />
							</button>
						</form>
						{trackingError && <p className='tracking-error'>{trackingError}</p>}
						<small className='tracking-privacy'>
							<ShieldCheck size={13} /> Repair details are private to your
							booking.
						</small>
					</div>
					<div className='tracking-result'>
						{tracked ? (
							<>
								<div className='tracking-result-head'>
									<span /> REPAIR UPDATE <b>{tracked.repairId}</b>
								</div>
								<h3>{tracked.status}</h3>
								<p>
									{tracked.device} · {tracked.model} · {tracked.issue}
								</p>
								<div className='tracking-progress'>
									<span className='complete'>
										<i>
											<Check size={12} />
										</i>
										<small>Requested</small>
									</span>
									<i />
									<span>
										<i>2</i>
										<small>Inspection</small>
									</span>
									<i />
									<span>
										<i>3</i>
										<small>Repair</small>
									</span>
									<i />
									<span>
										<i>4</i>
										<small>Ready</small>
									</span>
								</div>
								<div className='tracking-appt'>
									<CalendarDays size={15} /> Appointment{" "}
									<b>{tracked.appointment}</b>
								</div>
							</>
						) : (
							<div className='tracking-empty'>
								<div>
									<ScanLine size={21} />
								</div>
								<small>REPAIR STATUS</small>
								<h3>Your update, when you need it.</h3>
								<p>
									Repair status appears here after you enter your unique repair
									ID.
								</p>
								<span>
									<Clock3 size={14} /> Updates shared by your technician
								</span>
							</div>
						)}
					</div>
				</section>

				<section className='about-section' id='about'>
					<div className='section-wrap about-wrap'>
						<div className='about-mark'>
							<Plus size={42} strokeWidth={2.6} />
							<span>
								FIXTRIX
								<br />
								TACOMA
							</span>
						</div>
						<div className='about-copy'>
							<div className='eyebrow eyebrow-blue'>
								<span className='eyebrow-rule' /> BUILT AROUND YOUR EVERYDAY
							</div>
							<h2>
								Good service should feel <span>human.</span>
							</h2>
							<p>
								We’re a local Tacoma repair studio with a simple belief:
								technology should work for people, and a great repair should
								feel easy. We explain what’s happening, keep your data and time
								in mind, and never start work without your go-ahead.
							</p>
							<div className='about-signoff'>
								Local expertise. Neighborly care.
							</div>
						</div>
						<div className='about-aside'>
							INDEPENDENTLY
							<br />
							MINDED. LOCALLY
							<br />
							ROOTED.
							<ArrowDownRight size={22} />
						</div>
					</div>
				</section>

				<section className='review-section section-wrap'>
					<div className='review-top'>
						<div>
							<div className='eyebrow'>
								<span className='eyebrow-rule' /> GOOD WORDS FROM GOOD PEOPLE
							</div>
							<h2>
								Small fix. <span>Big relief.</span>
							</h2>
						</div>
						<div className='review-rating'>
							<div>★★★★★</div>
							<b>
								4.9 <small>/ 5</small>
							</b>
							<span>Local customer rating</span>
						</div>
					</div>
					<div className='review-grid'>
						{[
							[
								"KL",
								"K. Lee",
								"Phone screen repair",
								"Friendly, fast, and totally transparent about the price. My phone feels brand new again.",
							],
							[
								"DM",
								"D. Morales",
								"Laptop diagnostics",
								"They explained every option without pressure. The whole experience was refreshingly easy.",
							],
							[
								"AJ",
								"A. James",
								"Tablet repair",
								"Local, kind, and careful with my iPad. I’ll definitely come back when I need help.",
							],
						].map(([initials, name, job, quote]) => (
							<article key={initials}>
								<div className='review-stars'>★★★★★</div>
								<p>“{quote}”</p>
								<div className='review-person'>
									<span>{initials}</span>
									<b>
										{name}
										<small>{job}</small>
									</b>
									<BadgeCheck size={15} />
								</div>
							</article>
						))}
					</div>
					<p className='review-disclaimer'>
						Sample customer stories shown for preview. Replace with verified
						customer reviews before launch.
					</p>
				</section>

				<section className='faq-section' id='faq'>
					<div className='section-wrap faq-wrap'>
						<div className='faq-heading'>
							<div className='eyebrow'>
								<span className='eyebrow-rule' /> THE HELPFUL DETAILS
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
							<a href='tel:+12535550148'>
								Call (253) 555-0148 <ArrowUpRight size={15} />
							</a>
						</div>
						<div className='faq-list'>
							{faqList.map(([question, answer], index) => (
								<article
									className={openFaq === index ? "open" : ""}
									key={question}>
									<button
										onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
										aria-expanded={openFaq === index}>
										<span>{question}</span>
										<span>
											{openFaq === index ? <X size={15} /> : <Plus size={16} />}
										</span>
									</button>
									{openFaq === index && <p>{answer}</p>}
								</article>
							))}
						</div>
					</div>
				</section>

				<section className='journal-section section-wrap' id='journal'>
					<div className='journal-heading'>
						<div>
							<div className='eyebrow'>
								<span className='eyebrow-rule' /> THE FIXTRIX FIELD NOTES
							</div>
							<h2>
								A little tech <span>know-how.</span>
							</h2>
						</div>
						<button
							className='text-link'
							onClick={() => setPolicy("FIXTRIX Field Notes")}>
							All stories <ArrowRight size={16} />
						</button>
					</div>
					<div className='journal-grid'>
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
									className='journal-link'
									onClick={() => setPolicy(story)}>
									Read the story <ArrowUpRight size={15} />
								</button>
							</article>
						))}
					</div>
				</section>

				<section className='contact-section' id='contact'>
					<div className='section-wrap contact-wrap'>
						<div>
							<div className='eyebrow eyebrow-blue'>
								<span className='eyebrow-rule' /> RIGHT HERE IN TACOMA
							</div>
							<h2>
								We’re here when
								<br />
								tech gets <span>tricky.</span>
							</h2>
						</div>
						<div className='contact-details'>
							<a href='tel:+12535550148'>
								<span>
									<Phone size={17} />
								</span>
								<b>(253) 555-0148</b>
								<ArrowUpRight size={16} />
							</a>
							<a href='mailto:hello@fixtrix.com'>
								<span>
									<MapPin size={17} />
								</span>
								<b>Tacoma, Washington</b>
								<ArrowUpRight size={16} />
							</a>
							<p>
								<Clock3 size={15} /> Mon–Sat, 9am–6pm · By appointment
							</p>
							<button
								className='button button-blue'
								onClick={() => navigate("booking")}>
								Find your appointment <ArrowRight size={16} />
							</button>
						</div>
					</div>
				</section>
			</main>

			<footer className='site-footer' id='policies'>
				<div className='section-wrap'>
					<div className='footer-main'>
						<div className='footer-brand'>
							<Brand />
							<p>
								Thoughtful device repair
								<br />
								for Tacoma and nearby.
							</p>
							<a
								href='https://www.instagram.com/'
								target='_blank'
								rel='noreferrer'>
								Instagram <ArrowUpRight size={14} />
							</a>
						</div>
						<div className='footer-col'>
							<b>EXPLORE</b>
							<button onClick={() => navigate("services")}>Our services</button>
							<button onClick={() => navigate("pricing")}>
								Repair pricing
							</button>
							<button onClick={() => navigate("pickup")}>
								Pickup & drop-off
							</button>
							<button onClick={() => navigate("journal")}>Field notes</button>
						</div>
						<div className='footer-col'>
							<b>WE’RE HERE</b>
							<button onClick={() => navigate("about")}>About FIXTRIX</button>
							<button onClick={() => navigate("faq")}>FAQ</button>
							<button onClick={() => navigate("contact")}>Contact</button>
							<button onClick={() => navigate("tracking")}>
								Track a repair
							</button>
						</div>
						<div className='footer-col'>
							<b>THE DETAILS</b>
							{[
								"Privacy policy",
								"Terms & conditions",
								"Refund policy",
								"Warranty policy",
							].map((title) => (
								<button key={title} onClick={() => setPolicy(title)}>
									{title}
								</button>
							))}
						</div>
					</div>
					<div className='footer-bottom'>
						<span>© 2026 FIXTRIX REPAIR STUDIO. TACOMA, WA.</span>
						<span>MADE FOR THE THINGS THAT KEEP YOU GOING.</span>
						<a href='#home'>Back to top ↑</a>
					</div>
				</div>
			</footer>

			<nav className='mobile-nav' aria-label='Mobile navigation'>
				{mainNav.map(({ id, title, icon: Icon }) => (
					<button key={id} onClick={() => navigate(id)}>
						<Icon size={19} />
						<span>{title}</span>
					</button>
				))}
				<button
					className={showMore ? "active" : ""}
					onClick={() => setShowMore(!showMore)}
					aria-expanded={showMore}>
					<Ellipsis size={20} />
					<span>More</span>
				</button>
			</nav>
			{showMore && (
				<>
					<button
						className='sheet-backdrop'
						aria-label='Close menu'
						onClick={() => setShowMore(false)}
					/>
					<div className='more-sheet'>
						<div className='sheet-handle' />
						<div className='sheet-heading'>
							<span>Explore FIXTRIX</span>
							<button
								onClick={() => setShowMore(false)}
								aria-label='Close menu'>
								<X size={18} />
							</button>
						</div>
						<div className='more-grid'>
							{extraNav.map(([id, title]) => (
								<button key={id} onClick={() => navigate(id)}>
									{title}
									<ArrowUpRight size={15} />
								</button>
							))}
						</div>
						<a className='sheet-call' href='tel:+12535550148'>
							<Phone size={15} /> Call the Tacoma team{" "}
							<span>(253) 555-0148</span>
						</a>
					</div>
				</>
			)}
			{policy && (
				<div className='modal-backdrop' onClick={() => setPolicy("")}>
					<section
						className='policy-modal'
						role='dialog'
						aria-modal='true'
						aria-labelledby='policy-title'
						onClick={(event) => event.stopPropagation()}>
						<button
							className='modal-close'
							onClick={() => setPolicy("")}
							aria-label='Close'>
							<X size={19} />
						</button>
						<div className='eyebrow'>
							<span className='eyebrow-rule' /> FIXTRIX / TACOMA
						</div>
						<h2 id='policy-title'>{policy}</h2>
						<p>
							This preview does not contain legally reviewed business terms.
							Before launch, FIXTRIX should publish its own policy covering
							service scope, customer data, deposits, cancellations, refunds,
							and warranty exclusions for Washington State.
						</p>
						<p>
							For a repair, we’ll provide a written estimate and the applicable
							authorization and warranty terms for your approval before work
							begins.
						</p>
						<a href='mailto:hello@fixtrix.com'>
							Questions? Contact our team <ArrowUpRight size={15} />
						</a>
					</section>
				</div>
			)}
			<div className='prototype-note'>
				DEMO BUILD · Bookings are stored in this browser only. Payments and
				customer accounts are not connected.
			</div>
		</div>
	);
}

export default App;
