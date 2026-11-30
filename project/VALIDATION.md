# Validation & Verification Report — Astronomical Golf

## 1. Simulation Parameters & Numerical Setup
All validation tests were conducted using the core physics engine (`src/engine/`) with the following baseline parameters:
* **Integrator:** Velocity Verlet (2nd-order symplectic)
* **Baseline Timestep ($\Delta t$):** $\frac{1}{120}\text{ s} \approx 0.008333\text{ s}$
* **Gravitational Constant ($G$):** $4.0\text{ N}\cdot\text{m}^2/\text{kg}^2$
* **Softening Length ($\varepsilon$):** $0.1\text{ m}$
* **Central Star Mass ($M_1$):** $55.0\text{ kg}$ (fixed at origin)
* **Orbiting Planet Mass ($M_2$):** $3.0\text{ kg}$ at $r_0 = 5.5\text{ m}$ ($v_c = \sqrt{G M_1 / r_0} \approx 6.3246\text{ m/s}$)
* **Probe Mass ($m_p$):** $0.05\text{ kg}$ launched from Tee $\vec{r}_0 = (-11, -4)\text{ m}$

---

## 2. Timestep Convergence Study (`src/convergence.js`)
To verify numerical convergence without browser rendering overhead, the 3-body scenario (star, orbiting planet, and launched probe with $\vec{v}_0 = (6.8, 5.2)\text{ m/s}$) was integrated for $T = 2.5\text{ s}$ across four halved timesteps, using $\Delta t = 1/480\text{ s}$ as the high-resolution reference solution.


| Timestep ($\Delta t$) | Steps | Probe Position Error vs. $1/480\text{ s}$ ($\text{m}$) | Error Ratio | Observed Order ($p$) | Relative Energy Drift ($\|\Delta E / E_0\|$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $1/60\text{ s}$ | 150 | $1.6717 \times 10^{-2}$ | — | — | $1.202 \times 10^{-7}$ |
| $1/120\text{ s}$ | 300 | $3.9835 \times 10^{-3}$ | $4.20\times$ | $2.07$ | $2.381 \times 10^{-8}$ |
| $1/240\text{ s}$ | 600 | $7.9686 \times 10^{-4}$ | $5.00\times$ | $2.32$ | $5.564 \times 10^{-9}$ |
| $1/480\text{ s}$ | 1200 | $0$ (Reference) | — | — | $1.367 \times 10^{-9}$ |


**Interpretation:** Halving $\Delta t$ reduces position error by roughly $4\times$ ($p \approx 2.07\text{–}2.32$), confirming that the Velocity Verlet implementation achieves its theoretical second-order accuracy ($O(\Delta t^2)$). At the production timestep of $\Delta t = 1/120\text{ s}$, position error over a $2.5\text{ s}$ slingshot flight is under $4\text{ mm}$ ($3.98 \times 10^{-3}\text{ m}$).

---

## 3. Physical Conservation & Feature Validation (`runValidationTests()`)
In addition to timestep convergence, four domain-specific checks were executed in conservative mode ($e = 1.0$, zero drag):

| Test | Acceptance Criterion | Measured Value | Status |
| :--- | :--- | :--- | :--- |
| **1a. Orbital Energy Drift** ($t = 20.0\text{ s}$, 2,400 steps) | $|\Delta E / E_0| < 0.05\%$ | $4.747 \times 10^{-6}\%$ | **PASS** |
| **1b. Orbital Radius Drift** ($t = 20.0\text{ s}$, 2,400 steps) | $|\Delta r / r_0| < 0.5\%$ | $0.104\%$ | **PASS** |
| **2a. Ghost vs. Live Probe Error** ($t = 2.5\text{ s}$, 300 steps) | $|\vec{r}_{\text{actual}} - \vec{r}_{\text{predicted}}| < 10^{-10}\text{ m}$ | $8.882 \times 10^{-16}\text{ m}$ | **PASS** |
| **2b. Ghost Trajectory Compute Time** (300 steps) | $< 1.0\text{ ms}$ per frame | $0.700\text{ ms}$ | **PASS** |
| **3. Timestep Halving Speed Diff** ($1/120 \to 1/240\text{ s}$) | $|\Delta v / v| < 0.5\%$ | $2.253 \times 10^{-4}\%$ | **PASS** |

**Interpretation:**
* **Symplectic Stability:** Over $20\text{ s}$ (nearly 4 full planetary orbits), relative energy drift stays bounded at $4.75 \times 10^{-6}\%$ with no secular energy growth.
* **Exact Ghost Prediction:** Because the ghost predictor clones the full multi-body state and steps both the planet and probe forward using identical Velocity Verlet math, predicted and actual trajectories agree to IEEE-754 double-precision machine epsilon ($8.88 \times 10^{-16}\text{ m}$) while executing in $0.70\text{ ms}$.

---

## 4. Known Model Limitations & Regime of Validity
* **Fixed Central Star Approximation:** The central star (`fixed: true`) is pinned at $(0, 0)$ and does not recoil under the gravitational pull of the orbiting planet ($M_2/M_1 \approx 5.5\%$). Consequently, total linear momentum is not conserved when the star exerts external forces, though mechanical energy remains conserved.
* **Gravitational Softening ($\varepsilon = 0.1\text{ m}$):** A Plummer softening term $\sqrt{r^2 + \varepsilon^2}$ is used to prevent numerical singularities during close planetary flybys. At close approaches ($r < 0.5\text{ m}$), gravitational acceleration deviates slightly from an exact $1/r^2$ point-mass law.
* **2D Planar Restriction:** All orbits and slingshot maneuvers are constrained to a 2D plane;all modeling is done in plane.
* **Discrete Step Event Detection:** Goal capture (`SCORED`) and surface impacts (`CRASHED`) are checked at discrete $\Delta t = 1/120\text{ s}$ intervals rather than continuous swept-volume intersection, which can introduce up to $v \cdot \Delta t \approx 0.18\text{ m}$ of boundary crossing latency at maximum launch speed ($22\text{ m/s}$).
