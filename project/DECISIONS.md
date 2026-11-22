## constraint approach
**1**
plannned: Predict the position of the probe using the current position of the planet and star.
Did: Cloned the path of the planet, star, and prob to step with velocity Verlet to get accurate ghost path.
Why: Due to the movement of the planet during the flight of the probe, especially when you want to predict 400 steps, the influence changes direction.

**2**
Planned: Add a button that allows for some of the base information for the simulation to be shown.
Did: Kept all the previous information viewable while adding a bouton you can click that shows in it’s label that you can press D to active it. When pressed it reveals the extra information.
why: The information that is given for debug adds some clutter so letting it be hidden when not needed keeps the interface clean.


