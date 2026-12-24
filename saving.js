const schemes = [
  { title: "Flexible 365-Day Challenge", key: "savings", count: 365, step: 1 },
  { title: "52 Week (₹100 first week, +₹100 weekly)", key: "week100", count: 52, step: 100 },
  { title: "52 Week (₹50 first week, +₹50 weekly)", key: "week50", count: 52, step: 50 },
  { title: "100 Envelope Sprint (₹10 to ₹1000)", key: "envelope", count: 100, step: 10 }
];

for (const s of schemes) {
  const done = JSON.parse(localStorage.getItem(s.key)) || {};
  const box = document.createElement("details");
  const head = document.createElement("summary");
  const progress = document.createElement("p");
  const grid = document.createElement("div");
  grid.className = "days";

  // 1 + 2 + ... + n = n(n+1)/2, multiplied by the step
  const target = s.step * s.count * (s.count + 1) / 2;
  head.textContent = s.title + ": save up to ₹" + target.toLocaleString("en-IN");

  function update() {
    let saved = 0;
    for (const n in done) saved += n * s.step;
    progress.textContent = "Saved ₹" + saved.toLocaleString("en-IN") +
      " (" + Object.keys(done).length + " of " + s.count + " done)";
  }

  for (let n = 1; n <= s.count; n++) {
    const btn = document.createElement("button");
    btn.textContent = "₹" + n * s.step;
    if (done[n]) btn.className = "done";
    btn.addEventListener("click", function () {
      if (done[n]) delete done[n];
      else done[n] = new Date().toLocaleDateString("en-IN");
      btn.classList.toggle("done");
      localStorage.setItem(s.key, JSON.stringify(done));
      update();
    });
    grid.appendChild(btn);
  }

  update();
  box.append(head, progress, grid);
  document.getElementById("schemes").appendChild(box);
}
