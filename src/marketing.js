const { VITE_GA_ID: id, VITE_SEARCH_VERIFICATION: verification } = import.meta
  .env;
if (verification) {
  const meta = document.createElement("meta");
  meta.name = "google-site-verification";
  meta.content = verification;
  document.head.append(meta);
}
if (/^G-[A-Z0-9]+$/.test(id) && !location.search) {
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(tag);
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", id, {
    page_location: location.origin + location.pathname,
    send_page_view: true,
  });
}

