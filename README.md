<p align="center">
  <img src="./profile-banner-v3.svg" alt="Neural Engineering Lab: LLM agent connected to MCP tools and a simulated robot" width="100%">
</p>

<p align="center">
  <img src="https://avatars.githubusercontent.com/u/164069581?v=4" alt="Md Akib Rasel" width="112" />
</p>

<p align="center"><strong>MD AKIB RASEL · NEURAL ENGINEERING LAB</strong></p>

<h1 align="center">BUILDING INTELLIGENT SYSTEMS.</h1>

<p align="center">
  Exploring the intersection of AI, Robotics &amp; Embedded Intelligence.
</p>

<p align="center">
  MSc Electrical Engineering · Budapest University of Technology and Economics (BME)
  <br>
  Faculty of Electrical Engineering and Informatics (VIK)
  <br>
  <a href="https://www.mit.bme.hu/en">Department of Artificial Intelligence and Systems Engineering (MIT)</a>
  <br>
  Embedded AI · LLM-Based Robotics · Autonomous Systems · Smart Cities
</p>

<p align="center">
  <a href="https://github.com/mdakibrasel/ORBIT_ROS">ORBIT ROS</a> &nbsp;·&nbsp;
  <a href="#research-roadmap-webots-to-nvidia-isaac">Research roadmap</a> &nbsp;·&nbsp;
  <a href="https://mdakibrasel.github.io/mdakibrasel/">Portfolio</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/mdakibrasel/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="mailto:mdakibrasel@gmail.com">Email</a>
</p>

---

## 01 / About

I am an Electrical Engineering MSc student at the Budapest University of Technology and Economics (BME), within the **Faculty of Electrical Engineering and Informatics (VIK)** and the **Department of Artificial Intelligence and Systems Engineering (MIT)** in Budapest, Hungary. My interests sit at the intersection of **artificial intelligence, robotics, and embedded systems**.

My current research direction explores how Large Language Model (LLM) agents can interpret natural-language goals, use structured tools, and control robots in simulation. I am particularly interested in reliable agent behaviour, bounded actions, feedback-driven execution, and measurable evaluation.

## 02 / Featured research — ORBIT ROS

### LLM-based control of a simulated NAO humanoid

[**ORBIT ROS**](https://github.com/mdakibrasel/ORBIT_ROS) is my main public robotics project. It connects AI clients to a simulated NAO humanoid in Webots through the Model Context Protocol (MCP).

<p align="center">
  <a href="https://github.com/mdakibrasel/ORBIT_ROS">
    <img src="https://raw.githubusercontent.com/mdakibrasel/ORBIT_ROS/main/docs/assets/orbit_architecture.svg" alt="ORBIT ROS system architecture" width="100%">
  </a>
</p>

**Areas implemented in the project**
- Structured robot tools and deterministic input validation
- Guarded navigation and bounded task execution
- Task planning, execution monitoring, and feedback
- Optional SQLite task memory and experiment manifests
- Evidence capture to support reproducible evaluation

**Explore the project**
- [Source code and setup](https://github.com/mdakibrasel/ORBIT_ROS)
- [System architecture](https://github.com/mdakibrasel/ORBIT_ROS/blob/main/docs/assets/orbit_architecture.svg)
- [Implemented vs. proposed scope](https://github.com/mdakibrasel/ORBIT_ROS/blob/main/docs/IMPLEMENTED_VS_PROPOSED.md)
- [MCP tool reference](https://github.com/mdakibrasel/ORBIT_ROS/blob/main/docs/MCP_TOOLS.md)

<sub>Research boundary: ORBIT ROS is a simulation project using Webots. It has not been validated on a physical robot and is not a safety certification.</sub>

## 03 / Research interests

| Area | Current interests |
|---|---|
| **LLM-based robotics** | Natural-language robot control, agent planning, tool use |
| **Reliable AI agents** | Validation, feedback loops, memory, bounded execution |
| **Embedded AI** | AI at the intersection of electronics and embedded systems |
| **Autonomous systems** | Robot navigation, simulation, decision-making |
| **Smart Cities** | Intelligent automation and human-centred environments |

## 04 / Technical toolkit

*An honest snapshot of tools used in project work and areas currently being explored.*

<p>
  <strong>Project work</strong><br>
  <img src="https://img.shields.io/badge/Python-Project%20use-3776AB?style=flat-square&amp;logo=python&amp;logoColor=white" alt="Python, project use">
  <img src="https://img.shields.io/badge/Webots-Project%20use-00A6A6?style=flat-square" alt="Webots, project use">
  <img src="https://img.shields.io/badge/MCP-Project%20use-5965E0?style=flat-square" alt="MCP, project use">
  <img src="https://img.shields.io/badge/Git%20%26%20GitHub-Workflow-181717?style=flat-square&amp;logo=github&amp;logoColor=white" alt="Git and GitHub">
  <img src="https://img.shields.io/badge/VS%20Code-Development-007ACC?style=flat-square&amp;logo=visualstudiocode&amp;logoColor=white" alt="Visual Studio Code">
</p>

<p>
  <strong>Currently exploring</strong><br>
  <img src="https://img.shields.io/badge/LLM%20Agents-Research-8B5CF6?style=flat-square" alt="LLM agents">
  <img src="https://img.shields.io/badge/ROS-Learning-22314E?style=flat-square" alt="ROS, learning">
  <img src="https://img.shields.io/badge/Embedded%20Systems-Study-0F766E?style=flat-square" alt="Embedded systems">
  <img src="https://img.shields.io/badge/Linux-Learning-FCC624?style=flat-square&amp;logo=linux&amp;logoColor=black" alt="Linux, learning">
  <img src="https://img.shields.io/badge/AI%20Automation-Exploring-7C3AED?style=flat-square" alt="AI automation">
</p>

## Research roadmap — Webots to NVIDIA Isaac

The current semester focuses on completing and evaluating the existing ORBIT ROS project in Webots. In parallel, I am beginning a guided familiarisation with NVIDIA Isaac Sim and Isaac Lab to prepare for a possible simulation-platform transition next semester.

### Current semester — complete ORBIT ROS

- Continue or complete the existing Webots-based ORBIT ROS implementation.
- Test the current workflows across relevant scenarios and document limitations.
- Collect reproducible measurements and evidence for the end-of-semester report.
- Review research literature and identify open problems in reliable LLM-based robot control.
- Organise a group brainstorming session to define research goals, gaps, and possible next experiments.

### Preparation — NVIDIA Isaac ecosystem

This is a learning and familiarisation phase only; Isaac Sim has not yet been set up or used for project experiments.

- [NVIDIA Isaac Sim](https://developer.nvidia.com/isaac/sim) — understand the simulator and its capabilities.
- [Official Isaac Sim quick start](https://docs.isaacsim.omniverse.nvidia.com/6.1.0/introduction/quickstart_isaacsim.html) — review installation requirements, interface, and first steps.
- [Isaac Sim tutorials](https://hijimasa.github.io/isaac-sim-tutorials/latest/) — follow introductory learning materials.
- [Video tutorial playlist](https://www.youtube.com/playlist?list=PLQQ577DOyRN8rPqNkAeKa4WdAKT1CaA-G) — supplement documentation with guided demonstrations.
- [NVIDIA Isaac Lab](https://developer.nvidia.com/isaac/lab) — learn how it supports robot learning, training, and simulation workflows.

**Next semester — planned transition**

Subject to suitable GPU hardware and supervisor guidance, explore moving or extending the robotics experiments into NVIDIA Isaac Sim and Isaac Lab. The goal is to assess how the richer simulation and robot-learning ecosystem could support more advanced experiments.

### Research questions to investigate

- How can LLM agents plan and execute robot tasks reliably across different simulation environments?
- Which parts of the current Webots/MCP architecture can be reused in Isaac Sim?
- How should task success, safety constraints, recovery behaviour, and execution efficiency be measured?
- What additional value can physically based simulation and Isaac Lab provide for evaluating intelligent robot behaviour?

<sub>Roadmap status: Webots/ORBIT ROS is the current project focus. Isaac Sim and Isaac Lab are currently planned learning topics, not completed implementation work.</sub>

## Further research directions

- More reliable LLM-agent planning and execution
- Closed-loop robot control with state and feedback
- Multimodal perception for simulated robotics
- Reproducible benchmarks for language-driven robot tasks
- Human-centred intelligent environments and Smart City applications

## GitHub activity

<p align="center">
  <a href="https://github.com/mdakibrasel?tab=overview">
    <img src="https://ghchart.rshah.org/22d3ee/mdakibrasel" alt="GitHub contribution graph for Md Akib Rasel" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://github.com/mdakibrasel">
    <img src="https://github-readme-stats.vercel.app/api?username=mdakibrasel&amp;show_icons=true&amp;hide_border=true&amp;bg_color=0B1020&amp;title_color=67E8F9&amp;text_color=C7D2FE&amp;icon_color=818CF8" alt="GitHub statistics" width="49%">
  </a>
  <a href="https://github.com/mdakibrasel">
    <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=mdakibrasel&amp;layout=compact&amp;langs_count=6&amp;hide_border=true&amp;bg_color=0B1020&amp;title_color=67E8F9&amp;text_color=C7D2FE" alt="Most-used programming languages" width="49%">
  </a>
</p>

If a third-party statistics card is unavailable, visit the native [GitHub profile overview](https://github.com/mdakibrasel?tab=overview).

## Connect

- **Email:** [mdakibrasel@gmail.com](mailto:mdakibrasel@gmail.com)
- **LinkedIn:** [linkedin.com/in/mdakibrasel](https://www.linkedin.com/in/mdakibrasel/)
- **Portfolio:** [mdakibrasel.github.io/mdakibrasel](https://mdakibrasel.github.io/mdakibrasel/)
- **GitHub:** [github.com/mdakibrasel](https://github.com/mdakibrasel)

<p align="center">
  <sub>Research-led engineering at the intersection of intelligence, robotics, and autonomy.</sub>
</p>
