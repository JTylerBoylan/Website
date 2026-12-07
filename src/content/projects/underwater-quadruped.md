---
title: "SELQIE: Autonomous Underwater Quadruped"
summary: A complete autonomy stack for a legged robot that walks, jumps, swims and sinks its way across the seafloor. My master's thesis.
role: Researcher (M.S. thesis)
period: 2023 – 2025
org: FSU STRIDe Lab
tech: [C++, ROS2, SBMPO, MPC, OSQP, MuJoCo, Jetson AGX Orin, Stereo vision]
links:
  pdf: /docs/boylan-ms-thesis-2025.pdf
  pdfLabel: Thesis (PDF)
  repo: https://github.com/JTylerBoylan/SELQIE
featured: true
order: 10
---

Underwater gliders can cross huge distances on very little power, but once they reach a site they can't do close-up work. The STRIDe Lab's idea, funded by the Office of Naval Research with the University of Washington, is to have the glider carry a small legged rover down to the seafloor. The rover walks off, explores the target area on its own, and comes back.

**SELQIE** is that rover: a compact quadruped with two-degree-of-freedom legs fitted with fins, so it can walk, jump and swim. Radio doesn't work underwater, so it has to be fully autonomous. My thesis, *Design and Implementation of Software for Autonomous Underwater Quadruped Robots*, built the software that makes it so.

## The autonomy stack

Everything runs as ROS2 nodes on an NVIDIA Jetson AGX Orin inside the robot.

- **Localization:** fuses the IMU (a MicroStrain CV7-AHRS) with a depth sensor to estimate the robot's state.
- **Mapping:** stereo calibration done underwater, disparity maps from the ExploreHD cameras, and terrain maps built from them to find obstacles.
- **Gait planning:** a SBMPO-based planner searches over sequences of **walking, jumping, swimming and sinking**, with a cost model that captures how expensive each gait is. The result is the cheapest way to reach the goal, not just the shortest.
- **Local planners:** one per gait. Each turns the plan into velocity commands.
- **Stride generation:** converts the velocity commands into foot trajectories for the active gait. Walking uses a differential-drive model.
- **Model Predictive Control:** an MIT Cheetah–style convex MPC solved with OSQP, covering stance timing, foothold planning and stance/swing leg control.
- **Leg kinematics:** for SELQIE's symmetric five-bar leg linkage.

## Results

- **Fixing velocity tracking in simulation.** In MuJoCo, the simple walking model was badly off: at 0.15 m/s and 0.1 rad/s, actual speed was 43% off and turn rate 99% off. I swept 45 combinations of speed and turn rate and fit an empirical model. Feeding commands through its inverse cut the errors to **15%** and **under 5%**.
- **Pool test with a rock obstacle.** The full stack ran end to end. It mapped the rock, planned around it, and walked to within a meter of a goal 4 m away. The planner chose to **walk around the rock rather than jump and swim over it**, because swimming costs more energy.
- **Field test in the Wacissa River.** SELQIE ran on battery for **over two hours** at depths of about **2.5 m**, collecting camera, depth and IMU data for offline analysis. The sandy riverbed caused a lot of slipping, and spiked feet fixed most of it.

## What's next

Localization drift was the biggest limitation. The next steps are visual SLAM using the stereo cameras, possibly with sonar or a Doppler velocity log. After that come steadier gait choices around symmetric obstacles (the planner went back and forth between left and right before committing), better models of how water affects the robot, and detecting when each foot touches the ground.

<!-- TODO: add photos from the pool and river tests, and a diagram of the software architecture. -->
