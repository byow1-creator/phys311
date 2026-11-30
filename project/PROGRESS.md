# Progress 
## MUST Tier Status

| Item | Status | explanation |
| :--- | :--- | :--- |
| Single-body orbit | Done | |
| Launch projectile from fixed Tee | Done | |
| Goal with capture condition | Done | |
| Ghost Trajectory Predictor ("One New Thing") | Done | |
| Deployed to GitHub Pages | Done | |

## Validation Results

| Test | Expected | Measured | Pass? |
| :--- | :--- | :--- | :--- |
| 1a. Orbital Energy Drift ($t = 20.0\text{ s}$) | $|\Delta E / E_0| < 0.05\%$ | $4.747 \times 10^{-6}\%$ | Yes |
| 1b. Orbital Radius Drift ($t = 20.0\text{ s}$) | $|\Delta r / r_0| < 0.5\%$ | $0.104\%$ ($1.037 \times 10^{-1}\%$) | Yes |
| 2a. Ghost vs. Live Probe Position Error ($2.5\text{ s}$) | $|\vec{r}_{\text{actual}} - \vec{r}_{\text{predicted}}| < 10^{-10}\text{ m}$ | $8.882 \times 10^{-16}\text{ m}$ | Yes |
| 2b. Ghost Preview Compute Time ($300\text{ steps}$) | $< 1.0\text{ ms}$ | $0.700\text{ ms}$ | Yes |
| 3. (Bonus) Timestep Halving Convergence ($\Delta t = 1/120 \to 1/240\text{ s}$) | $|\Delta v / v| < 0.5\%$ | $2.253 \times 10^{-4}\%$ | Yes |



## decisions 

**1**
plannned: Predict the position of the probe using the current position of the planet and star.
Did: Cloned the path of the planet, star, and prob to step with velocity Verlet to get accurate ghost path.
Why: Due to the movement of the planet during the flight of the probe, especially when you want to predict 400 steps, the influence changes direction.

**2**
Planned: Add a button that allows for some of the base information for the simulation to be shown.
Did: Kept all the previous information viewable while adding a bouton you can click that shows in it’s label that you can press D to active it. When pressed it reveals the extra information.
why: The information that is given for debug adds some clutter so letting it be hidden when not needed keeps the interface clean.

**3** 
Planned: Set e to 1 so that the system becomes completely conservative
Did: Set the toggle to the key of C as well as added a button to change the value of e. Also prevents the status of crashed allowing the satellite to bounce off of the two other bodies.
Why: The crash state sets the kinetic energy to zero which brakes conservation laws, preventing this allows for all the conservation laws to be held true to make the simulation simpler.

**4**
Planned: Pause the simulation and read the HUD at fixed timestamps to check the energy drift, ghost path accuracy, and the convergence of the timesteps
Did: Added an automatic function at the end of the main file that checked the three proposed testes that had a pass/ fail table in the f12 window. 
why: There is an intrinsic error that comes with pausing the simulation at time intervals that the computer can get rid of. It also allows for a very clear demonstration of if the test was a success or a fail.




## BUG FIXES 
**1** The ghost path would not change to show where the probe would be deflected by the changing position of the planet. The cause was due to the fact that in my function drawTrajectoryPreview() I didn’t consistently account for the real position of the planet rather treating the planet as a projectile on a straight path. This cause extrema disagreement of the path from the ghost path. The fix included using velocity Verlet for the planets path and had to make a clone ghost simulation to know the path of the planet. 

**2** Some times the satellite bounces off of the planet. This lead me to look for a reason why that was happing . This lead me to seeing that resolveCollisions(world) had two almost identical loops inside it that overlapped in what they accomplished. To fix it I just put all of the functions into one loop preventing errors on collision.

## Plan for next week
For next week I plan on tackling the fallowing items in the order listed, the ability to speed up the simulation, set a number of allowed attempts, a changeable scale for the viewing window.