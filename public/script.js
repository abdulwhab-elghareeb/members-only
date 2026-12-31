const pad = (num) => num.toString().padStart(2, "0");

function formatUTCToLocal(isoDate) {
  const utcDate = new Date(isoDate);
  if (isNaN(utcDate.getTime())) throw new Error("Invalid date string");

  const year = utcDate.getFullYear();
  const month = pad(utcDate.getMonth() + 1);
  const day = pad(utcDate.getDate());
  const hours = pad(utcDate.getHours());
  const minutes = pad(utcDate.getMinutes());

  return `${year}-${month}-${day} | ${hours}:${minutes}`;
}

[...document.querySelectorAll("time")].forEach((date) => {
  if (date.textContent.includes("?")) return;
  const isoDate = new Date(date.textContent).toISOString();
  date.textContent = formatUTCToLocal(isoDate);
});
