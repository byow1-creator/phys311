import { World } from "./engine/world.js";
import { Body } from "./engine/body.js";
import { NewtonGravity } from "./engine/forces.js";
import { VelocityVerlet } from "./engine/integrators.js";
import { Vec2 } from "./engine/Vec2.js";

// Scenario parameters matching Astronomical Golf Level 1
const G = 4.0;
const EPS = 0.1;
const M_STAR = 55.0;
const M_PLANET = 3.0;
const R0 = 5.5;
const V_CIRC = Math.sqrt((G * M_STAR) / R0);
const T_TOTAL = 2.5; // Total simulated flight time in seconds

function runSimulation(dt) {
  const world = new World({
    integrator: VelocityVerlet,
    restitution: 1.0,
    bounds: null
  });

  world.addForce(new NewtonGravity(G, EPS));

  // 1. Central Star
  world.add(new Body({
    pos: new Vec2(0, 0),
    vel: new Vec2(0, 0),
    mass: M_STAR,
    radius: 1.1,
    fixed: true,
    tag: "star"
  }));

  // 2. Orbiting Planet
  world.add(new Body({
    pos: new Vec2(0, R0),
    vel: new Vec2(-V_CIRC, 0),
    mass: M_PLANET,
    radius: 0.55,
    fixed: false,
    tag: "planet"
  }));

  // 3. Probe launched from Tee (-11, -4)
  const probe = world.add(new Body({
    pos: new Vec2(-11, -4),
    vel: new Vec2(6.8, 5.2),
    mass: 0.05,
    radius: 0.22,
    fixed: false,
    tag: "probe"
  }));

  const E0 = world.totalEnergy();
  const steps = Math.round(T_TOTAL / dt);

  for (let i = 0; i < steps; i++) {
    world.step(dt);
  }

  const E_final = world.totalEnergy();
  const relEnergyDrift = Math.abs((E_final - E0) / E0);

  return {
    dt,
    steps,
    probePos: probe.pos.clone(),
    probeVel: probe.vel.clone(),
    relEnergyDrift
  };
}

// Run across 4 halved timesteps
const dts = [1 / 60, 1 / 120, 1 / 240, 1 / 480];
const results = dts.map(runSimulation);

// Use the finest timestep (1/480 s) as our reference solution
const ref = results[results.length - 1];

console.log("=== Astronomical Golf: Headless Convergence Study (T = 2.5 s) ===\n");
console.log(
  "dt (s)".padEnd(14) +
  "Steps".padEnd(8) +
  "Pos Error vs 1/480 (m)".padEnd(26) +
  "Error Ratio".padEnd(15) +
  "Order (p)".padEnd(12) +
  "|dE / E0|"
);
console.log("-".repeat(90));

let prevError = null;

for (let i = 0; i < results.length; i++) {
  const r = results[i];
  const posError = r.probePos.sub(ref.probePos).len();

  let ratioStr = "—";
  let orderStr = "—";

  if (prevError !== null && posError > 0) {
    const ratio = prevError / posError;
    const order = Math.log2(ratio);
    ratioStr = `${ratio.toFixed(2)}x`;
    orderStr = order.toFixed(2);
  }

  console.log(
    `1/${Math.round(1 / r.dt)}`.padEnd(14) +
    `${r.steps}`.padEnd(8) +
    `${i === results.length - 1 ? "0 (Reference)" : posError.toExponential(4)}`.padEnd(26) +
    ratioStr.padEnd(15) +
    orderStr.padEnd(12) +
    `${r.relEnergyDrift.toExponential(3)}`
  );

  prevError = posError;
}
