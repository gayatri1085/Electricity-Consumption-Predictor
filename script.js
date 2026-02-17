function predict() {
  let fans = parseInt(document.getElementById("fans").value || 0);
  let ac = parseInt(document.getElementById("ac").value || 0);
  let lights = parseInt(document.getElementById("lights").value || 0);
  let budget = parseInt(document.getElementById("budget").value || 0);

  let units = fans*30 + ac*150 + lights*10;
  let cost = units * 6;

  let msg = `Estimated Units: ${units}\nEstimated Bill: ₹${cost}`;
  if (cost > budget) msg += "\n⚠ Reduce AC usage to save money.";

  document.getElementById("result").innerText = msg;
}
