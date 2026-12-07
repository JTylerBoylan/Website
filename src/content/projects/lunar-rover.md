---
title: "ET-Quad: Extreme Terrain Quadruped"
summary: Terrain mapping and gait-aware path planning for a lunar quadruped that walks, climbs and swims. Built for NASA's 2022 BIG Idea Challenge.
role: Autonomy software
period: 2022
org: NASA BIG Idea Challenge
tech: [C++, ROS Noetic, SBMPO, Hybrid A*, Terrain mapping, Raspberry Pi]
thumbnail: ../../assets/projects/lunar-rover/etquad-render.jpg
order: 40
---

For the 2022 **NASA BIG Idea Challenge** (Extreme Terrain Mobility), a team of about two dozen FAMU-FSU students built **ET-Quad**: a 6 kg quadruped designed to explore lunar craters. Its legs and feet let it walk over rough ground, climb steep rocky slopes and swim or wade through soft regolith, all without changing hardware.

![Three photos of ET-Quad walking on gravel, climbing a rock wall and swimming in water](../../assets/projects/lunar-rover/etquad-modes.jpg)

*ET-Quad walking, climbing and swimming.*


## What I worked on

I worked on the robot's autonomy. All mapping and planning ran on a cluster of four Raspberry Pi 4 computers on board.

- **Terrain mapping.** A C++/ROS program turns depth-camera and LiDAR point clouds into an elevation map. It labels each area as flat, climbable or an obstacle, and assigns the gait the robot should use there.
- **Path planning.** I wrote my own Hybrid A\* planner for local and global planning, and helped connect the maps to the team's SBMPO planner. That planner orders gaits, for example: back up, walk around an obstacle, then switch to climbing to get up a 60° slope.
- **Running the autonomy code:** planning, obstacle detection and communication with the base station.

On the robot, perception updated about every 150 ms. Local planning on a 5 m × 5 m map took about 22 ms with an obstacle and 3 ms without one.

![Left: ET-Quad facing a rock and a steep hill. Right: the resulting elevation map, colored by the gait to use in each region, with a planned path](../../assets/projects/lunar-rover/obstacle-and-map.jpg)

*ET-Quad facing an obstacle and a 60° hill (left), and the map it builds, colored by gait, with the planned path (right).*


## Thermally aware planning

The same planner was extended to account for the **lunar day–night temperature cycle**. A thermal model of the robot and the terrain lets it choose routes that avoid dangerously cold (or hot) ground. On a simulated 141 m crater, it planned paths that followed the warmer rim instead of crossing cold ground, in under a second. That work became a conference paper I co-authored (see SBMPO and the About page).

![3D crater terrain colored by temperature, with the planner's sampled expansions and the chosen path along the rim](../../assets/projects/lunar-rover/thermal-crater-plan.jpg)

*Temperature-aware planning on a simulated crater.*
