## BUG FIXES 
**1** The ghost path would not change to show where the probe would be deflected by the changing position of the planet. The cause was due to the fact that in my function drawTrajectoryPreview() I didn’t consistently account for the real position of the planet rather treating the planet as a projectile on a straight path. This cause extrema disagreement of the path from the ghost path. The fix included using velocity Verlet for the planets path and had to make a clone ghost simulation to know the path of the planet. 

## decisions 

* **Collapsible Debug HUD Overlay:** Placed body count, contacts/step, and max speed behind a `D` / `?debug=1` toggle so the main game HUD stays uncluttered.
