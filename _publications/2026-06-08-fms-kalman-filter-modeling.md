---
title: "Kalman Filtering Based Flight Management System Modeling for AAM Aircraft"
collection: publications
category: conferences
permalink: /publication/2026-fms-kalman-filter-modeling
date: 2026-06-08
venue: "AIAA AVIATION 2026 Forum, San Diego, CA, June 2026. AIAA 2026-4076"
authors: "<b>B. Kandoria</b> and A. S. Samyal"
thumbnail: "research/fms-kalman.jpg"
thumbnail_alt: "Predicted aircraft position with a one-sigma uncertainty band from the Kalman filter"
excerpt: "A Kalman filter uncertainty propagation method that models flight management system correction with a sigmoid-blended measurement noise covariance, calibrated on ADS-B data and up to two orders of magnitude faster than Monte Carlo."
links:
  - name: "Paper"
    url: "https://doi.org/10.2514/6.2026-4076"
  - name: "arXiv"
    url: "https://arxiv.org/abs/2602.14948"
  - name: "PDF"
    url: "https://arxiv.org/pdf/2602.14948"
citation: 'B. Kandoria and A. S. Samyal, "Kalman Filtering Based Flight Management System Modeling for AAM Aircraft," AIAA AVIATION 2026 Forum, San Diego, CA, 2026, AIAA 2026-4076. doi:10.2514/6.2026-4076.'
---

**Abstract.** Advanced Air Mobility (AAM) operations are planned to utilize strategic flight planning services that predict temporal uncertainties to validate flight plans against hazards such as weather cells, restricted airspaces, and CNS disruption areas. This paper presents a Kalman Filter-based uncertainty propagation method that models Flight Management System (FMS) correction behavior through a sigmoid-blended measurement noise covariance. The sigmoid formulation generalizes existing discrete FMS activation thresholds into a continuous, tunable function that smoothly transitions the filter's measurement noise based on progress toward each waypoint. When the measurement noise is high, due to an inverse relationship, the Kalman gain is small and thus uncertainty grows; as the aircraft nears a waypoint, measurement noise decreases as a function of progress, the Kalman gain increases, and state covariance contracts which models the FMS progressively correcting toward the planned trajectory. The approach is computationally efficient (up to two orders of magnitude faster than Monte Carlo methods), scales with control inputs, and is parametrically tunable for different classes of aircraft. The measurement noise covariance is calibrated using real Automatic Dependent Surveillance-Broadcast (ADS-B) data from commercial Instrument Flight Rules (IFR) flights serving as surrogates for future AAM operations, achieving coverage probability conservative relative to theoretical Gaussian predictions at the 1-σ confidence level on a hold out verification dataset (N = 36). Parameter sensitivity analysis across multiple flight routes demonstrates robust behavior, and comparative evaluation against Monte Carlo and Linear Propagation methods contextualizes the method's computational and accuracy trade-offs.

![Kalman filter uncertainty propagation]({{ '/images/research/fms-kalman.jpg' | relative_url }})

Presented at the AIAA AVIATION 2026 Forum, San Diego, CA.

**Links:** [AIAA (doi:10.2514/6.2026-4076)](https://doi.org/10.2514/6.2026-4076) · [arXiv:2602.14948](https://arxiv.org/abs/2602.14948) · [PDF](https://arxiv.org/pdf/2602.14948)

