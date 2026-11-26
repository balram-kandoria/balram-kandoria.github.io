---
title: "Satellite Inertial Loading, Modal, and Thermal Analysis"
excerpt: "Finite element analysis of an idealized satellite under launch loads, free vibration, and a steady-state thermal gradient in Patran/Nastran."
collection: portfolio
group: "Student Research and Coursework"
order: 3
period: "Sep 2020 – Oct 2020 · UC Davis"
date: 2020-10-01
header:
  teaser: "projects/card-satellite-fea.jpg"
teaser_alt: "Stress contour on the satellite model under launch loading"
---

<p class="project-meta">EAE 133 Finite Element Analysis, UC Davis · Patran / Nastran · <a href="https://drive.google.com/file/d/10crBKJZL-HmSz0qBpRKGC5manYHKU8hq/view">Lab report (PDF)</a></p>

The task was to analyze a satellite under conditions typical of launch, deployment, and operation, using **Patran** with the **Nastran** solver. The analysis had three load cases.

**Launch inertial loading.** The satellite's upper and lower platform corners were constrained in translation only, and G-loads were applied in X, Y, and Z. This case tests the service-worthiness of the idealized satellite and gives its displacement and stress distribution.

**Free vibration.** Using the same constraints, I extracted the first 10 natural mode shapes. A free-vibration analysis finds the frequencies at which the structure deforms into each mode shape; no external load is applied, and the solver finds the modes directly.

**Thermal.** The last case computes the temperature gradient across the satellite in a steady-state orientation in space.

<div class="figure-row">
  <figure><img src="{{ '/images/projects/satellite-fea-2.jpg' | relative_url }}" alt="Finite element mesh of the satellite"><figcaption>Model and mesh</figcaption></figure>
  <figure><img src="{{ '/images/projects/satellite-fea-1.jpg' | relative_url }}" alt="Stress contour under launch loading"><figcaption>Launch inertial loading</figcaption></figure>
  <figure><img src="{{ '/images/projects/satellite-fea-4.jpg' | relative_url }}" alt="A mode shape of the satellite"><figcaption>Free-vibration mode shape</figcaption></figure>
  <figure><img src="{{ '/images/projects/satellite-fea-3.jpg' | relative_url }}" alt="Temperature contour on the satellite"><figcaption>Steady-state thermal gradient</figcaption></figure>
</div>

The full write-up is in the [lab report](https://drive.google.com/file/d/10crBKJZL-HmSz0qBpRKGC5manYHKU8hq/view).
