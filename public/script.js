[...document.querySelectorAll("time")].forEach((date) => {
  if (date.textContent.includes("?")) return;
  const localOffset = new Date().getTimezoneOffset();
  const utc = new Date(date.textContent);
  utc.setMinutes(utc.getMinutes() - localOffset);
  date.textContent = utc
    .toLocaleString("en-us", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "numeric",
      hour12: true,
      minute: "2-digit",
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    })
    .replace(",", " | ");
});
