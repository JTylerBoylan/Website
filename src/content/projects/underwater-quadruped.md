---
title: Autonomous Underwater Quadruped
summary: Full software stack for a legged robot that walks on the sea floor, from motion control and MPC to localization and sensing.
role: Researcher (M.S. thesis)
period: 2023 – 2025
org: FSU STRIDe Lab
tech: [C++, ROS2, OSQP, MPC, Eigen]
featured: true
order: 10
---

My master's thesis, *Design and Implementation of Software for Autonomous Underwater Quadruped Robots*, covered the complete software architecture for a quadruped built to walk underwater.

## What I built

- The overall architecture: motion control, localization and sensor integration, designed to hold up in a dynamic underwater environment.
- A **Model Predictive Controller** based on the MIT Cheetah's, solved with OSQP, for precise position and velocity control.
- Separate **ROS2 packages** for each component so they can be reused across other robots.

<!-- TODO: add photos/video of the robot, a diagram of the software architecture, and results. -->
