const definitions = {
  temperature: {
    label: "Temperatur",
    unit: "°C",
    lo: 17,
    hi: 27,
    base: 21.3,
    swing: 1.65,
    threshold: 24,
    decimals: 1,
  },
  humidity: {
    label: "Luftfuktighet",
    unit: "%",
    lo: 25,
    hi: 75,
    base: 51,
    swing: 9,
    threshold: 60,
    decimals: 0,
  },
  co2: {
    label: "CO₂",
    unit: "ppm",
    lo: 350,
    hi: 1350,
    base: 735,
    swing: 185,
    threshold: 1000,
    decimals: 0,
  },
};
type Metric = keyof typeof definitions;
const round = (n: number) => n.toFixed(2);
const format = (n: number, precision = 0) =>
  new Intl.NumberFormat("nb-NO", {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(n);
function data(n: number, metric: Metric, days: number) {
  const d = definitions[metric];
  const phase = metric === "temperature" ? 0.6 : metric === "humidity" ? 2 : 1.4;
  return Array.from({ length: n }, (_, index) => {
    const age = days * (index / (n - 1) - 1);
    const wave =
      Math.sin(age * Math.PI * 2 + phase) * 0.75 +
      Math.cos(age * 2.6 + phase) * 0.44 +
      Math.sin(age * 27.3) * 0.12 +
      Math.cos(age * 51.4) * 0.09 +
      Math.exp(-((age + 0.31) ** 2) / 0.012) * 0.54;
    return d.base + d.swing * wave;
  });
}
for (const root of document.querySelectorAll<HTMLElement>("[data-workbench]")) {
  let metric: Metric = "temperature";
  let days = 1;
  const threshold = root.querySelector<HTMLInputElement>("[data-threshold]");
  const metricButtons = root.querySelectorAll<HTMLButtonElement>("[data-metric]");
  const rangeButtons = root.querySelectorAll<HTMLButtonElement>("[data-range]");
  function setText(selector: string, value: string) {
    const element = root.querySelector(selector);
    if (element) element.textContent = value;
  }
  function render() {
    const d = definitions[metric];
    const samples = data(days === 1 ? 49 : 113, metric, days);
    const y = (value: number) => 173 - ((value - d.lo) / (d.hi - d.lo)) * 172;
    const points = samples.map(
      (value, index) => `${round((index / (samples.length - 1)) * 640)},${round(y(value))}`,
    );
    const path = "M" + points.join("L");
    const last = samples.at(-1) ?? d.base;
    const peak = Math.max(...samples);
    root.querySelector("[data-trend]")?.setAttribute("d", path);
    root.querySelector("[data-area]")?.setAttribute("d", path + "L640,173H0Z");
    const h = round(y(last));
    root
      .querySelector("[data-point]")
      ?.setAttribute("d", `M634,${h} a3 3 0 1 1 6 0 a3 3 0 1 1 -6 0`);
    const guide = root.querySelector("[data-guide]");
    guide?.setAttribute("d", `M0,${round(y(d.threshold))}H640`);
    guide?.setAttribute("visibility", threshold?.checked ? "visible" : "hidden");
    root.querySelector("[data-limit]")?.toggleAttribute("hidden", !threshold?.checked);
    setText("[data-reading]", format(last, d.decimals));
    setText("[data-unit]", d.unit);
    setText("[data-peak]", `${format(peak, d.decimals)} ${d.unit}`);
    setText("[data-limit]", `Eksempel: ${format(d.threshold)} ${d.unit}`);
    setText('[data-axis="hi"]', format(d.hi));
    setText('[data-axis="mid"]', format((d.hi + d.lo) / 2));
    setText('[data-axis="lo"]', format(d.lo));
    setText("[data-start]", days === 1 ? "24 t siden" : "7 d siden");
    setText("[data-middle]", days === 1 ? "12 t siden" : "3,5 d siden");
    root
      .querySelector(".bench-chart")
      ?.setAttribute(
        "aria-label",
        `${d.label}, siste ${days === 1 ? "24 timer" : "7 dager"}. Siste måling ${format(last, d.decimals)} ${d.unit}. Høyeste ${format(peak, d.decimals)} ${d.unit}.`,
      );
    metricButtons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.metric === metric)),
    );
    rangeButtons.forEach((b) =>
      b.setAttribute("aria-pressed", String(Number(b.dataset.range) === days * 24)),
    );
  }
  metricButtons.forEach((button) =>
    button.addEventListener("click", () => {
      const next = button.dataset.metric;
      if (next && Object.hasOwn(definitions, next)) {
        metric = next as Metric;
        render();
      }
    }),
  );
  rangeButtons.forEach((button) =>
    button.addEventListener("click", () => {
      days = button.dataset.range === "168" ? 7 : 1;
      render();
    }),
  );
  threshold?.addEventListener("change", render);
  render();
}
