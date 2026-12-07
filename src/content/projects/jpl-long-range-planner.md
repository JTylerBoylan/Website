---
title: Frontier Planner for Long-Range Off-Road Autonomy
summary: A long-range planner that lets JPL's DARPA RACER vehicle get around large obstacles by remembering where it has been and where unexplored ground begins.
role: Robotics Intern
period: Summer 2024
org: NASA JPL
tech: [C++, ROS, Graph search, Dijkstra, State lattice planning, OpenCV, Multithreading]
thumbnail: ../../assets/projects/jpl-long-range-planner/racer-vehicle.jpg
featured: true
order: 30
---

**DARPA RACER** (Robotic Autonomy in Complex Environments with Resiliency) is a program to make off-road autonomous vehicles drive as fast as a human driver. At JPL I worked on the planning stack for the team's vehicle, a Polaris RZR that drives itself across rocky desert terrain.

## The problem

The vehicle plans in layers. Mid-, short- and micro-range planners each build a cost-to-go map with a state-lattice planner and hand the result down to the next layer, and the micro-range map drives an MPPI controller. This works well nearby, but the planning time grows with the *square* of the map size. A planner that updates twice a second over 100 m would take about 10 seconds per update over 1 km, and minutes over 5 km.

The practical result: when the vehicle met a large concave obstacle bigger than its map, it forgot what it had already explored and got trapped.

## My approach: plan to frontiers

Instead of a giant detailed map, I built a **sparse graph** of the places that matter:

- **Odometry nodes** dropped along the vehicle's path like breadcrumbs. Each one has a twin facing the opposite way, so the planner can choose to backtrack.
- **Frontier nodes:** the edges between known and unknown terrain. I extracted them from the traversability map with OpenCV contour detection and grouped them into clusters, so they're remembered even after they leave the local map.
- **Edges** between nodes. Their costs and paths come from the existing state-lattice planner, which I adapted into a shared library. Each solve took up to about 600 ms, so the solves run on a **background thread** that handles first the node with the most unestimated edges. When the terrain changes, edge costs are updated cheaply along the stored path instead of being replanned.

To decide which frontier to head for, a plain straight-line distance to the goal caused a back-and-forth "lawn-mowing" pattern. I replaced it with a **Dijkstra heuristic map** that treats the vehicle's own tracks as walls. Frontiers boxed in by explored ground then look expensive, which pushes the vehicle around obstacles. A second Dijkstra pass over the graph spreads cost-to-goal back to every node, and the planner publishes the results as goals for the short-range planner.

![Color-mapped heuristic map with the vehicle's past path drawn as a red wall and frontier points scattered around it](../../assets/projects/jpl-long-range-planner/heuristic-map.png)

*The Dijkstra heuristic map. The vehicle's tracks (red) act as walls, so frontiers behind them cost more.*

![Dense green graph of edges connecting odometry and frontier nodes across a simulated course](../../assets/projects/jpl-long-range-planner/edge-graph.png)

*Edges between odometry and frontier nodes built up over a mission.*


## Results

In simulation, on a mission where the existing mid-range planner got stuck behind large concave obstacles, the frontier planner **finished the mission**. It backtracked when it needed to, drove straight across open ground, and stayed close to a baseline path computed with an oversized map. Updates took **10–40 ms**.

![Plot of the vehicle's path through Mission 02, routing around large concave walls](../../assets/projects/jpl-long-range-planner/mission02-frontier.png)

*The frontier planner's path through Mission 02.*

It also finished a very different tree-maze mission, which suggests the approach isn't tuned to one map. Testing on the real vehicle was left as the next step.

![Plot of the frontier planner's path through a field of trees in the Maze 03 mission](../../assets/projects/jpl-long-range-planner/maze03-frontier.png)

*Maze 03: a tree-filled course the planner also finished.*
