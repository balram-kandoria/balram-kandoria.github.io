---
title: "Rubik's Cube Solving Robot"
excerpt: "A from-scratch cube model and solver in Python driving a six-stepper-motor robot, built to practice mechatronics, CAD, and software integration."
collection: portfolio
group: "Personal Projects"
order: 0
period: "2023 – 2024 · Personal"
date: 2023-01-01
header:
  teaser: "projects/card-rubik-cube-robot.jpg"
teaser_alt: "3D plot of a scrambled Rubik's cube from the solver's virtual model"
---

<p class="project-meta">Personal project · Python, stepper motors, CAD · <a href="https://github.com/balram-kandoria/rubikCubeSolver">Code on GitHub</a></p>

I started this project to build skills in mechatronics, CAD, and software integration. It combines the three parts of a robotics system: software, hardware, and modeling.

## Software

The software is written from scratch, without an existing cube modeler or solver. It includes a plottable virtual cube that can be manipulated with Python commands, and it serves two purposes: generating instructions for a machine to manipulate a real cube, and providing a virtual model to test solving algorithms against each other to find the most time- and move-efficient solve.

The first solver implements the beginner's method, a well-defined sequence that is straightforward to code: white cross, white corners, second-layer edges, yellow cross, ordered yellow cross, yellow corners, and ordered yellow corners.

<div class="figure-row">
  <figure><img src="{{ '/images/projects/rubik-1.jpg' | relative_url }}" alt="Cube after the white cross step"><figcaption>White cross</figcaption></figure>
  <figure><img src="{{ '/images/projects/rubik-2.jpg' | relative_url }}" alt="Cube after the first layer"><figcaption>First layer</figcaption></figure>
  <figure><img src="{{ '/images/projects/rubik-3.jpg' | relative_url }}" alt="Cube after the second layer"><figcaption>Second layer</figcaption></figure>
  <figure><img src="{{ '/images/projects/rubik-4.jpg' | relative_url }}" alt="Cube after the yellow cross"><figcaption>Yellow cross</figcaption></figure>
  <figure><img src="{{ '/images/projects/rubik-5.jpg' | relative_url }}" alt="Cube after ordering the yellow cross"><figcaption>Ordered yellow cross</figcaption></figure>
  <figure><img src="{{ '/images/projects/rubik-6.jpg' | relative_url }}" alt="Cube after the yellow corners"><figcaption>Yellow corners</figcaption></figure>
  <figure><img src="{{ '/images/projects/rubik-7.jpg' | relative_url }}" alt="Solved cube"><figcaption>Solved</figcaption></figure>
</div>

## Hardware

The first hardware test drove a single face through one full revolution on a partially built frame designed to hold all six stepper motors.

{% include youtube.html id="_lq6G7vrrZU" title="First stepper motor test turning one cube face" %}

The prototype then connected all six faces and executed the solver's instructions for a one-turn scramble, verifying both the mechanism and the correctness of the solve sequence.

{% include youtube.html id="MwnfUr-jpOg" title="Prototype robot with all six faces connected" %}

The main lesson was stiffness: during solve tests the plastic vertical stands visibly deflected by more than 10 mm, so a face would not complete its rotation and the next turn would jam. Aluminum parts or a stiffer structural design would address this.

## Perception (planned)

Typing the cube state in by hand is slow and error-prone. The planned approach is a computer-vision system that reads the cube, constructs the digital model, and hands it to the solver, which produces the instructions the robot executes.
