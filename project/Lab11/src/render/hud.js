export function drawHUD(ctx, world, e0, p0, fps, tPhysics, tRender, mouseWorldPos, golfState = null) {
  const currentEnergy = world.totalEnergy();
  const currentMomentum = world.totalMomentum();

  let energyDriftPercent = 0;
  if (e0 !== 0) {
    energyDriftPercent = ((currentEnergy - e0) / Math.abs(e0)) * 100;
  }

  const timeEl = document.getElementById("hudTime");
  const energyEl = document.getElementById("hudEnergy");
  const driftEl = document.getElementById("hudDrift");
  const momEl = document.getElementById("hudMom");
  const fpsEl = document.getElementById("hudFps");

  if (timeEl) timeEl.textContent = `${world.time.toFixed(2)} s`;
  if (energyEl) energyEl.textContent = `${currentEnergy.toFixed(4)} J`;
  if (momEl) momEl.textContent = `${currentMomentum.length().toFixed(4)}`;
  if (fpsEl) fpsEl.textContent = `${Math.round(fps)}`;

  if (driftEl) {
    driftEl.textContent = `${energyDriftPercent.toFixed(3)} %`;
    driftEl.style.color = Math.abs(energyDriftPercent) > 1.0 ? "#ef4444" : "#38bdf8";
  }

  const bodiesEl = document.getElementById("hudBodies");
  const contactsEl = document.getElementById("hudContacts");
  const maxSpeedEl = document.getElementById("hudMaxSpeed");

  if (bodiesEl) bodiesEl.textContent = `${world.bodies.length}`;
  if (contactsEl) contactsEl.textContent = `${world.stepContacts ?? 0}`;
  if (maxSpeedEl) {
    let maxV = 0;
    for (const b of world.bodies) {
      const s = b.vel.len();
      if (s > maxV) maxV = s;
    }
    maxSpeedEl.textContent = `${maxV.toFixed(2)} m/s`;
  }

  if (golfState) {
    const strokesEl = document.getElementById("hudStrokes");
    const speedEl = document.getElementById("hudSpeed");
    const statusEl = document.getElementById("hudStatus");

    const probeSpeed = golfState.activeProbe ? golfState.activeProbe.vel.len().toFixed(2) : "0.00";
    const maxStr = golfState.maxStrokes >= 99 ? "∞" : golfState.maxStrokes;

    if (strokesEl) strokesEl.textContent = `${golfState.strokes} / ${maxStr}`;
    if (speedEl) speedEl.textContent = `${probeSpeed} m/s`;
    if (statusEl) {
      statusEl.textContent = golfState.status;
      statusEl.style.color =
        golfState.status === "SCORED" ? "#10b981" :
        (golfState.status === "CRASHED" || golfState.status === "LOST" || golfState.status === "OUT OF ATTEMPTS") ? "#ef4444" : "#38bdf8";
    }
  }
}
