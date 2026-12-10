export const MONTH_OPTIONS = [
  { value: "01", label: "January", short: "Jan" },
  { value: "02", label: "February", short: "Feb" },
  { value: "03", label: "March", short: "Mar" },
  { value: "04", label: "April", short: "Apr" },
  { value: "05", label: "May", short: "May" },
  { value: "06", label: "June", short: "Jun" },
  { value: "07", label: "July", short: "Jul" },
  { value: "08", label: "August", short: "Aug" },
  { value: "09", label: "September", short: "Sep" },
  { value: "10", label: "October", short: "Oct" },
  { value: "11", label: "November", short: "Nov" },
  { value: "12", label: "December", short: "Dec" },
];

export function getYearOptions() {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let y = currentYear + 1; y >= currentYear - 5; y--) {
    years.push(String(y));
  }
  return years;
}

export function parseMonthValue(rawMonth) {
  const now = new Date();
  const defaultYear = String(now.getFullYear());
  const defaultMonth = String(now.getMonth() + 1).padStart(2, "0");

  if (!rawMonth) {
    const opt = MONTH_OPTIONS.find((m) => m.value === defaultMonth);
    return {
      year: defaultYear,
      month: defaultMonth,
      value: `${defaultYear}-${defaultMonth}`,
      display: `${opt?.short || defaultMonth} ${defaultYear}`,
    };
  }

  const str = String(rawMonth).trim();
  if (str.includes("-")) {
    const [y, m] = str.split("-");
    const padded = String(m).padStart(2, "0");
    const opt = MONTH_OPTIONS.find((item) => item.value === padded);
    if (opt && /^\d{4}$/.test(y)) {
      return { year: y, month: opt.value, value: `${y}-${opt.value}`, display: `${opt.short} ${y}` };
    }
  }

  const byName = MONTH_OPTIONS.find(
    (item) =>
      item.short.toLowerCase() === str.toLowerCase() ||
      item.label.toLowerCase() === str.toLowerCase() ||
      item.value === str.padStart(2, "0")
  );

  const resolvedMonth = byName ? byName.value : defaultMonth;
  const resolvedShort = byName ? byName.short : MONTH_OPTIONS.find((m) => m.value === defaultMonth)?.short;

  return {
    year: defaultYear,
    month: resolvedMonth,
    value: `${defaultYear}-${resolvedMonth}`,
    display: `${resolvedShort} ${defaultYear}`,
  };
}
