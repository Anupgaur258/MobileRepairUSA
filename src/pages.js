export const pages = {
  home: "Device Repair in Tacoma, WA",
  about: "About FIXTRIX",
  services: "Our services",
  pricing: "Repair pricing",
  booking: "Book an appointment",
  pickup: "Pickup & drop-off",
  tracking: "Track my repair",
  contact: "Contact us",
  faq: "Frequently asked questions",
  blog: "Blog",
  policies: "Policies",
  privacy: "Privacy policy",
  terms: "Terms & conditions",
  refund: "Refund policy",
  warranty: "Warranty policy",
  "blog/battery-care": "Battery care guide",
  "blog/device-data": "Device data guide",
  "blog/device-care": "Make your tech last",
};
export const pathFor = (id) => (id === "home" ? "/" : "/" + id);
export const articlePath = (title) =>
  pathFor(Object.keys(pages).find((id) => pages[id] === title));
