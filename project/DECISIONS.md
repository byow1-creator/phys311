## constraint approach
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



