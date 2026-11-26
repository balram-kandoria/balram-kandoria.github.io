---
title: "Airfoil Optimizer"
excerpt: "A Python tool that reshapes an existing airfoil to meet target lift and drag, using Bézier interpolation, shape-modifying functions, and XFOIL-driven Pareto search."
collection: portfolio
group: "Personal Projects"
order: 1
period: "2020 – 2022 · Personal"
date: 2022-01-01
header:
  teaser: "projects/card-airfoil-optimizer.jpg"
teaser_alt: "Family of airfoil shapes produced by the optimizer"
links:
  - name: "Code"
    url: "https://github.com/balram-kandoria/Project-Airfoil-Optmization"
---

<p class="project-meta">Personal project · Python, XFOIL · <a href="https://github.com/balram-kandoria/Project-Airfoil-Optmization">Code on GitHub</a></p>

This project grew out of my [senior capstone]({{ '/projects/capstone-delivery-drone/' | relative_url }}), where the best available airfoil was only a close match to our required flight performance. The Airfoil Optimizer takes an airfoil that is already near the design condition and reshapes it to meet user-defined C<sub>L</sub> and C<sub>D</sub> targets.

It has three core components:

1. **A Bézier curve interpolator** that builds a very fine 2-D mesh from a user-supplied coordinate file, so viscous flow results do not depend on how many points the original geometry file had.
2. **Shape-modifying functions** for crest position, camber, and trailing-edge position, each applied in small increments, since large changes can introduce discontinuities and degrade performance.
3. **An optimizer** that makes copies of the airfoil, perturbs each with a different modifying function, evaluates them in XFOIL, and keeps the best one as the starting point for the next iteration until it converges or reaches the iteration cap.

## Coordinate interpolation

Built-in interpolation libraries, such as SciPy's, limit how many points they generate along a curve, and flow-solver results can vary with the number of input coordinates. I first implemented the PARSEC method, which solves for airfoil coordinates from 11 geometric parameters, but it produced large errors and made differences between airfoil families hard to control. I switched to Bézier curves, iteratively adjusting control-node positions to match the airfoil surface. The interpolator can match an arbitrarily complex airfoil as long as the coordinate file is ordered correctly and has a minimum number of points.

<div class="figure-row">
  <figure><img src="{{ '/images/projects/airfoil-bezier-naca.jpg' | relative_url }}" alt="Bezier fit of a NACA 2412 airfoil"><figcaption>Bézier fit of a NACA 2412</figcaption></figure>
  <figure><img src="{{ '/images/projects/airfoil-bezier-complex.jpg' | relative_url }}" alt="Bezier fit of a more complex airfoil"><figcaption>Bézier fit of a complex airfoil</figcaption></figure>
</div>

## Shape-modifying functions

The optimization is only as capable as the functions that modify the airfoil. Of the many dimensions that describe an airfoil, a few dominate lift and drag, so I limited the optimizer to crest position, camber, and trailing-edge location. This keeps computation fast and the program simple while still allowing enough change to reach the target flight condition.

<div class="figure-row">
  <figure><img src="{{ '/images/projects/airfoil-camber.jpg' | relative_url }}" alt="Airfoil with camber changed by 32 percent"><figcaption>Camber +32%</figcaption></figure>
  <figure><img src="{{ '/images/projects/airfoil-te.jpg' | relative_url }}" alt="Airfoil with trailing edge position changed"><figcaption>Trailing-edge position shift</figcaption></figure>
  <figure><img src="{{ '/images/projects/airfoil-crest.jpg' | relative_url }}" alt="Airfoil with crest position changed"><figcaption>Crest position to 0.4</figcaption></figure>
</div>

## Optimizer

The optimizer sweeps two parameters in a nested loop and uses XFOIL's C<sub>L</sub> and C<sub>D</sub> to build a Pareto front of candidate airfoils. It then refines one parameter at a time, rebuilding the Pareto front at each stage, and stops early with a solution report if the target conditions are met.

<figure class="project-figure"><img src="{{ '/images/projects/airfoil-optimizer.jpg' | relative_url }}" alt="Many airfoil outlines produced while the optimizer varies upper crest and trailing edge location"><figcaption>The optimizer varying upper crest and trailing-edge location in the nested sweep.</figcaption></figure>
