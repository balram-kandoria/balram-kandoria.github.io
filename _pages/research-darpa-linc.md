---
layout: single
title: "Assured-Autonomy Perception for DARPA LINC"
permalink: /research/darpa-linc/
author_profile: true
---

{% include base_path %}

<p class="entry-row__venue">Aurora Flight Sciences · Lead Perception Design Engineer · Jul 2024 – Dec 2024</p>
<p class="entry-row__note">Boeing Engineering Career Fellowship Program, rotation 3</p>

DARPA's **Learning Introspective Control (LINC)** program develops control systems that adapt their control laws in real time to stay safe when conditions change unexpectedly. Aurora Flight Sciences' architecture for the program was demonstrated on uncrewed surface vessels in scenarios such as autonomous marine docking and underway replenishment (UNREP), in collaboration with MIT and Sandia National Laboratories.

I led the design of the **perception subsystem** for this assured-autonomy architecture, which provides human-adaptive control under system failures.

<figure class="project-figure"><img src="{{ '/images/research/linc-perception.jpg' | relative_url }}" alt="Block diagram: camera and GPS/IMU measurements feed a Kalman filter with variable data voting, whose output goes to the control-handoff logic"><figcaption>Perception architecture: a multi-sensor Kalman filter with variable data voting sits between the sensors and the control-handoff logic.</figcaption></figure>

## What I did

- **Multi-sensor fusion with fault detection.** Built a Kalman filter that fuses camera and GPS/IMU measurements with a variable data-voting architecture. It detects when a sensor degrades and shifts trust between modalities, so a faulty state estimate never reaches the control-handoff logic.
- **Demonstration.** Demonstrated the subsystem at a customer demonstration at Sandia National Laboratories, working with MIT's Aerospace Controls Laboratory and Marine Autonomy Lab (PavLab).
- **Control.** Implemented and refined LQR, MRAC, and adaptive OBLTR controllers on the test vehicles for UNREP docking scenarios.

## On the water

{% include youtube.html id="s9f7VvJYl6A" title="Machine Learning-Enabled Safety Control Tested on the Charles River (DARPAtv)" %}
<p class="entry-row__note">Video: DARPAtv, <a href="https://www.youtube.com/watch?v=s9f7VvJYl6A">Machine Learning-Enabled Safety Control Tested on the Charles River – Adapting to the Unexpected</a> (Apr 2025).</p>

<div class="figure-row">
  <figure><img src="{{ '/images/research/linc-on-water.jpg' | relative_url }}" alt="Twin-hulled uncrewed surface vessel on the Charles River with the Boston skyline behind it"><figcaption>The WAM-V test vehicle on the Charles River</figcaption></figure>
  <figure><img src="{{ '/images/research/linc-sunset.jpg' | relative_url }}" alt="Test vehicle on the river near a dock in low sun"><figcaption>Late-day testing</figcaption></figure>
  <figure><img src="{{ '/images/research/linc-night.jpg' | relative_url }}" alt="View over the dock and river toward the Boston skyline at night"><figcaption>The dock at night</figcaption></figure>
</div>

## Why it matters

An adaptive controller is only as trustworthy as the state estimate it acts on. If a camera is blinded or a GPS signal degrades, a naive filter passes the error straight into the controller and into any decision to hand control back to a human. Detecting degradation inside the estimator, and shifting weight to the healthy sensors, keeps the rest of the assured-autonomy stack working from estimates it can trust. The same theme runs through my [run-time monitor for ML vision]({{ base_path }}/publication/2026-refueling-error-monitor-patent) and my [uncertainty-aware trajectory prediction]({{ base_path }}/publication/2026-fms-kalman-filter-modeling) work.

## Links

<div class="entry-links">
  <a href="https://www.aurora.aero/2024/07/29/advancing-adaptive-technology-for-better-vehicle-control/">Aurora Flight Sciences: program overview</a>
  <a href="{{ base_path }}/experience/#boeing-linc">Role on my experience timeline</a>
</div>
