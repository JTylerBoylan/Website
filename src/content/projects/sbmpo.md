---
title: SBMPO
summary: Sample-Based Model Predictive Optimization, a C++ trajectory planner I developed and co-wrote a book about.
role: Developer & co-author
period: 2022 – 2025
tech: [C++, Motion planning, Optimization, Heuristic search]
links:
  repo: https://github.com/JTylerBoylan/sbmpo
  book: https://www.routledge.com/Trajectory-Planning-Using-Dynamics-and-Power-Models-A-Heuristics-Based-Approach/Ordonez-Harper-Boylan-CollinsJr/p/book/9781041034407
thumbnail: ../../assets/projects/sbmpo/crater-expansions.png
featured: true
order: 20
---

**Sample-Based Model Predictive Optimization (SBMPO)** plans robot trajectories by sampling control inputs, running them through a model of the robot, and searching the resulting graph for the lowest-cost route to the goal, guided by a heuristic. The cost can be anything the model can predict: distance, time, energy, or even temperature. That makes it a good fit for robots whose way of moving affects the cost, like a legged robot choosing between walking, climbing and swimming.

![Two 3D plots of a crater's ground temperature at different times of the lunar day](../../assets/projects/sbmpo/crater-temperatures.png)

*Crater ground temperature at two points in the lunar day, used as a planning cost.*


## Where I've used it

- **ET-Quad**, a lunar quadruped: planning gait sequences on onboard terrain maps, and thermally aware routes across simulated lunar craters.
- **SELQIE**, an underwater quadruped (my master's thesis): choosing between walking, jumping, swimming and sinking based on the energy each one costs.

![Simulated view of SBMPO's sampled walking trajectories for SELQIE heading toward a goal](../../assets/projects/sbmpo/selqie-walking-plan.png)

*SBMPO's samples and final path for SELQIE's walking planner.*


## The book

I co-wrote *Trajectory Planning Using Dynamics and Power Models: A Heuristics Based Approach* (CRC Press, 2025) with C. Ordonez, M. Harper and E. G. Collins Jr. It covers SBMPO's approach to planning with dynamic and power models and the heuristics that make it fast.

