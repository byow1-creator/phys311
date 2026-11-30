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

## **Must** 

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


## **Should** 
**1**
Planned: Make additional scenes be selectable with different conditions.

Did: Made two more “Holes” that add an addition orbiting body each time up to three. Kept Tee and Goal locations the same.

Why: More moving bodies change the gravity field over time more dynamically this makes the timing of the shot more important.


**2**
Planned: Have a slider for the scale of the simulation window.

Did: Added a View Scale slider (`15` to `45 px/m`) connected directly to `camera.scale`, plus adjusted zoom when switching between Holes.

Why: With more planets the size of the orbits is increased, in addition to the fact that the probe can has a short orbit that extends further than the original size of the widow.


**3**
Planned: Make a slider for speed control 
Did: Made a drop down instead to have a section (`0.5x`, `1.0x`, `2.0x`, and `4.0x`) connected to `simState.speed` alongside the `+` and `-` keyboard shortcuts.

Why Some of the larger orbits takes several seconds to reach the goal. Having controle of the sim speed allows for shorter wait times. Being able to slow down also helps with viewing fast movements.

**4**
Planned: Make a limit on attempts that prevents further play when reached.

Did: Made a “par” drop down with (`3`, `5`, or `Unlimited`) options tracked in `golfState.maxStrokes`, displaying `Stroks: X / Y` in the HUD and locking pointer launches (`OUT OF Stokes`) once the limit is reached until the hole is reset.

Why: Limiting attempts adds a level of difficulty that makes the game more engaging 
