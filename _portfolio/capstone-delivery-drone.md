---
title: "Autonomous Delivery Drone (Senior Capstone)"
excerpt: "Led aerodynamic analysis for a two-quarter team design of an autonomous delivery drone flying into a 20-knot headwind."
collection: portfolio
group: "Student Research and Coursework"
order: 1
period: "Mar 2020 – Jun 2020 · UC Davis"
date: 2020-06-01
header:
  teaser: "projects/card-capstone-drone.jpg"
teaser_alt: "3D model of the capstone delivery drone"
---

<p class="project-meta">Senior capstone, UC Davis · Team project · Role: aerodynamics lead</p>

Over two quarters, my team designed and presented a fully autonomous delivery drone capable of autonomous takeoff and landing. The mission was to deliver a 6" × 6" × 3" package to a nearby facility while flying into a constant 20-knot headwind, and the mission statement also called for any supporting ground equipment, such as a package unloader or a takeoff and landing assist.

I led the aerodynamic analysis: choosing the airfoil for our flight condition and weight, analyzing headwind performance, selecting motors and designing propellers for maximum output at minimum weight, and performing initial sizing.

<div class="figure-row">
  <figure><img src="{{ '/images/projects/capstone-drone-1.jpg' | relative_url }}" alt="Isometric view of the drone model"><figcaption>Isometric view</figcaption></figure>
  <figure><img src="{{ '/images/projects/capstone-drone-2.jpg' | relative_url }}" alt="Side view of the drone model"><figcaption>Side view</figcaption></figure>
  <figure><img src="{{ '/images/projects/capstone-drone-3.jpg' | relative_url }}" alt="Front view of the drone model"><figcaption>Front view</figcaption></figure>
</div>

## Preliminary design

I produced the drone's initial sizing. Sizing depends on stall speed, takeoff distance and threshold, landing distance, rate of climb, cruise, and climb gradient; the binding constraints are the minimum criteria that guarantee flight. Here, the intersection of the stall-speed and takeoff-threshold constraints set the approximate power requirement and wing size.

<figure class="project-figure"><img src="{{ '/images/projects/capstone-constraint.jpg' | relative_url }}" alt="Constraint diagram of power loading versus wing loading with the design point marked"><figcaption>Constraint diagram (power loading vs. wing loading) with the selected design point.</figcaption></figure>

## Airfoil selection

As the team's aerodynamicist, I used the lift and drag equations to find the minimum C<sub>L</sub> and C<sub>D</sub> required, compiled candidate airfoils, and weighed their strengths (high lift, low drag, stable moments) against weaknesses (risk of turbulent flow, shape complexity for structural strength). I then chose the airfoil that most closely matched the RFP's flight condition: stable flight in a 20-knot headwind.

The process yielded the closest match rather than a perfect one. That gap between the required performance and what off-the-shelf airfoils offered is what led me to build the [Airfoil Optimizer]({{ '/projects/airfoil-optimizer/' | relative_url }}).

<figure class="project-figure"><img src="{{ '/images/projects/capstone-airfoil-cl.jpg' | relative_url }}" alt="Lift coefficient versus angle of attack for three candidate airfoils"><figcaption>Lift coefficient vs. angle of attack for candidate airfoils.</figcaption></figure>

## Headwind study

Because the RFP specified headwinds of up to 20 knots, I studied how headwind raises drag and therefore the power needed to stay above stall speed, and compared it with the tailwind case. The headwind case required more engine output, which drove our battery sizing, propeller efficiency, motor type, and ultimately the airfoil choice.

The propellers were designed with the [BEM propeller design code]({{ '/projects/propeller-design/' | relative_url }}) I wrote for EAE 130A.
