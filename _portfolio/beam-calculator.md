---
title: "Beam and Truss Displacement Calculator"
excerpt: "A direct-stiffness-method solver for beam and truss structures that assembles local and global stiffness matrices and writes a full solution report."
collection: portfolio
group: "Personal Projects"
order: 3
period: "2021 · Personal"
date: 2021-01-01
header:
  teaser: "projects/card-beam-calculator.jpg"
teaser_alt: "Beam and Truss Displacement Calculator"
---

<p class="project-meta">Personal project · Python · <a href="https://github.com/balram-kandoria/Direct-Method-Beam-Stress-Calculator">Code on GitHub</a> · <a href="https://docs.google.com/document/d/1ClgI1nzARUaBEzwxzzG92kC_ktYVtP3Ma6IeYa4JuFA/view">Example output</a></p>

The beam displacement calculator uses the **direct stiffness method** to find the maximum deflection of a beam. For each element it computes the angle and length, builds the local stiffness matrix, and transforms it into the global coordinate system. Results are written to a solution report in a text file for later reference.

The beam solver uses a 9-degree-of-freedom formulation instead of the full 12 to simplify the calculations: it ignores displacement in z and rotation about x and y. The truss solver takes similar inputs but uses the standard 4-degree-of-freedom formulation, since truss members carry no bending moment.

**Example.** The [example output](https://docs.google.com/document/d/1ClgI1nzARUaBEzwxzzG92kC_ktYVtP3Ma6IeYa4JuFA/view) shows the program analyzing a 5-node, 4-element beam with distributed loads and with point forces applied along elements rather than at nodes. Every local and global quantity is printed for each element, which makes it easy to check the work by hand.
