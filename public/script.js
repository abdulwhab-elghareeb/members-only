[...document.querySelectorAll("time")].forEach((date) => {
  if (date.textContent.includes("?")) return;
  date.textContent = Temporal.PlainDateTime.from(date.textContent)
    .toZonedDateTime("UTC", { disambiguation: "reject" })
    .withTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone)
    .toPlainDateTime()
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
