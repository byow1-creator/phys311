# Astronomical Golf — N-Body Orbital Slingshot Simulation

**Live Simulation:** https://byow1-creator.github.io/phys311/project/Lab11/

**Astronomical Golf**  is like golf if the ball was a probe in a 2D orbit. Players can launch the probe from the **TEE** and take advantage of gravity to curve the path into the **GOAL**. The only limitations is final speed must be less than **6.0 m/s**.

---

## Key Features
* **Real-Time Cloned-State Ghost Path prediction:** Clones the central star, orbiting planets, and probe into a virtual Velocity Verlet loop to preview exact trajectories before launch.
* **Three Multi-Planet Holes:**
  * **Hole 1 (Single Planet):** One circularly orbiting planet (r = 5.5 m).
  * **Hole 2 (Dual Orbit):** Two counter-spaced planets (r = 4.5 m and 8.2 m).
  * **Hole 3 (Triple Slingshot):** Three nested planets (r = 4.0 m, 7.0 m, and 10.0 m).
* **Interactive Physics & Camera Controls:** Adjustable central star mass (20–120 kg), camera view scale (15–45 px/m), ghost preview (60–420 steps), simulation playback speed (0.5×–4.0×), and put limits (3, 5, or Unlimited).
* **Responsive Desktop & Mobile Support:** Side-by-side controls panel on desktop and touch-captured slingshot aiming on mobile viewports.


---

## Controls & Shortcuts

### Mouse & Touch
* **Click / Touch & Drag:** Pull back from the Tee to aim your launch velocity vector. Further from the tee stronger the hit (caped at 22 m/s). 
* **Release:** Launch the probe/Hit the bal.
* **Click / Tap (after `CRASHED` or `LOST`):** Reset probe to the Tee for your next attempt.

### Keyboard Shortcuts
* **`Space`**: Pause / Resume simulation
* **`.`**: Advance one physics timestep (Δ t = 1/120 s) while paused
* **`R`**: Reset current hole and attempt counter
* **`+` / `-`**: Increase or decrease simulation speed
* **`D`**: Toggle Debug HUD (`Bodies`, `Contacts`, `Max |v|`)
* **`C`**: Toggle Conservative Test Mode (e = 1.0, elastic collisions, zero capture/crash halting)

---

## Physics & Numerical Model
* **Force Law:** Pairwise softened Newtonian gravity with $G = 4.0\text{ N}\cdot\text{m}^2/\text{kg}^2$ and softening length $\varepsilon = 0.1\text{ m}$:
  $$\vec{F}_{ij} = \frac{G \, m_i \, m_j}{\left(r_{ij}^2 + \varepsilon^2\right)^{3/2}} \, \vec{r}_{ij}$$
* **Integrator:** 2nd-order symplectic **Velocity Verlet** running at a fixed physics slice $\Delta t = \frac{1}{120}\text{ s}$ inside an accumulator loop.
* **Win / Loss Rules:**
  * **`SCORED`**: $|\vec{r}_p - \vec{r}_{\text{goal}}| \le 1.05\text{ m}$ **and** $|\vec{v}_p| \le 6.0\text{ m/s}$
  * **`CRASHED`**: Probe contacts the star or any orbiting planet
  * **`LOST`**: Probe escapes beyond $|\vec{r}_p| > 35\text{ m}$


---

## Validation Highlights
Full methodology, convergence tables, and model limitations are documented in [`VALIDATION.md`](VALIDATION.md).

| Metric | Criterion | Measured Result | Status |
| :--- | :--- | :--- | :--- |
| **Velocity Verlet Convergence Order** (T = 2.5 s) | p ≈ 2.0 (2nd-order) | p = 2.07–2.32 | **PASS** |
| **Orbital Energy Drift** (t = 20.0 s, 2,400 steps) | \(\vert{}\Delta E / E_0\vert{} < 0.05\%\) | 4.747 × 10⁻⁶% | **PASS** |
| **Orbital Radius Drift** (t = 20.0 s, 2,400 steps) | \(\vert{}\Delta r / r_0\vert{} < 0.5\%\) | 0.104% | **PASS** |
| **Ghost vs. Live Probe Error** (t = 2.5 s, 300 steps) | < 10⁻¹⁰ m | 8.882 × 10⁻¹⁶ m | **PASS** |
| **Ghost Preview Compute Time** (300 steps) | < 1.0 ms | 0.700 ms | **PASS** |

---

---

## Acknowledgments & AI Usage
* **Physics Reference:** Orbital mechanics, central-force motion, and gravitational slingshot principles referenced from *Classical Mechanics* by John R. Taylor.
* **Course Framework:** Core simulation engine architecture (`Vec2`, `World`, `Camera`, `VelocityVerlet`, and fixed-timestep accumulator loop) adapted from course lab templates.
* **AI Usage:** AI coding assistance was used to help debug problems, brainstorm solutions, and format equations for markdown. 