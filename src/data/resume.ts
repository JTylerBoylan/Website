// Structured résumé data for the About page. Source: public/resume.pdf.

export const experience = [
  {
    org: "Ghost Robotics",
    role: "Robotic Software Engineer",
    place: "Philadelphia, PA",
    period: "May 2025 – Present",
    points: [
      "Redesigned the core robot SDK in C++ to decouple control logic from platform-specific hardware, so learning-based (RL) locomotion policies run alongside classical controllers on a dynamically stable legged robot.",
      "Re-implemented the locomotion control stack in the new SDK: joint- and leg-space PID, a whole-body controller, gait scheduling and Raibert-style touchdown planning.",
      "Built a persistent probabilistic mapping system that fuses point clouds from multiple Intel RealSense cameras into one voxel grid.",
      "Refactored safety-critical production code for real-time performance and safer internal APIs; interviewed robotics software engineering candidates.",
    ],
  },
  {
    org: "NASA Jet Propulsion Laboratory",
    role: "Robotics Summer Intern",
    place: "Pasadena, CA",
    period: "Summer 2024",
    points: [
      "Worked on an unmanned ground vehicle for autonomous navigation in rocky desert terrain.",
      "Developed a long-range path planner using frontier-based graph construction to improve cost-to-goal estimates for shorter-range planners, and benchmarked it for real-time operation.",
    ],
  },
  {
    org: "FAMU-FSU College of Engineering — STRIDe Lab",
    role: "Researcher",
    place: "Tallahassee, FL",
    period: "Summer 2023 – Summer 2025",
    points: [
      "Designed and implemented the full software architecture for an autonomous underwater quadruped robot: motion control, localization and sensor integration.",
      "Implemented a Model Predictive Controller based on the MIT Cheetah, using the OSQP solver.",
    ],
  },
  {
    org: "FAMU-FSU College of Engineering",
    role: "Teaching Assistant — Intro to Mobile Robotics",
    place: "Tallahassee, FL",
    period: "Fall 2023, Fall 2024",
    points: [
      "Built a ROS1 system to drive RC cars over a mobile hotspot with LiDAR, SLAM and speed control, plus a MATLAB library for students to control them through the ROS Toolbox.",
    ],
  },
  {
    org: "FAMU-FSU College of Engineering — NASA BIG Idea Challenge",
    role: "Autonomy Software (student team)",
    place: "Tallahassee, FL",
    period: "Summer 2022 – Fall 2022",
    points: [
      "Wrote a Hybrid A* planner and a C++/ROS terrain-mapping pipeline for a quadrupedal lunar rover.",
    ],
  },
  {
    org: "Aircraft Electric Motors",
    role: "Summer Intern",
    place: "Miami, FL",
    period: "Summer 2022",
    points: ["Programmed a Universal Robots arm with an automatic CNC door to automate milling of a fixture part."],
  },
] as const;

export const education = [
  {
    school: "Florida State University",
    degree: "M.S. Mechanical Engineering — Dynamics and Controls",
    date: "May 2025",
    note: "Thesis: “Design and Implementation of Software for Autonomous Underwater Quadruped Robots”",
  },
  {
    school: "Florida State University",
    degree: "B.S. Mechanical Engineering, Minor in Computer Science",
    date: "May 2023",
  },
] as const;

export const skills = {
  Languages: ["C++", "Python", "MATLAB", "CUDA", "LaTeX"],
  "Robotics & libraries": ["ROS1 / ROS2", "Eigen", "OSQP", "MuJoCo", "CMake"],
  "Tools & platforms": ["Linux", "Docker", "GitLab", "Jetson Xavier / Orin", "Raspberry Pi", "Arduino"],
  "Web & games": ["TypeScript", "Next.js", "Postgres", "Claude API"],
} as const;

export const interests = [
  "Robot software design",
  "Path planning and control",
  "Optimization algorithms",
  "Terrain mapping",
  "Exploration (space & sea)",
] as const;

export const publications = [
  {
    citation:
      "C. Ordonez, M. Harper, J. T. Boylan, and E. G. Collins Jr. Trajectory Planning Using Dynamics and Power Models: A Heuristics Based Approach. Chapman and Hall/CRC, 2025.",
    url: "https://doi.org/10.1201/9781003623830",
    publisher:
      "https://www.routledge.com/Trajectory-Planning-Using-Dynamics-and-Power-Models-A-Heuristics-Based-Approach/Ordonez-Harper-Boylan-CollinsJr/p/book/9781041034407",
  },
  {
    citation:
      "C. Ordonez, J. Boylan, S. Duval, et al. “Energy Aware Motion Planning for Underwater Gliders With Energy Harvesting Capabilities.” Proceedings of ASME IMECE 2023, Vol. 7: Energy.",
  },
  {
    citation:
      "C. Ordonez, J. Ordonez, J. Boylan, and J. Clark. “Thermally Informed Motion Planning to Enhance Mission Endurance of Mobile Robots.” 8th Thermal and Fluids Engineering Conference (TFEC), 2023.",
  },
] as const;

export const hobbies = ["Free diving", "Indoor & beach volleyball", "Hiking", "Video game design"] as const;
