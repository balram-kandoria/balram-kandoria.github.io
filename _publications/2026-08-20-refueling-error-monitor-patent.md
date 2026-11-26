---
title: "Real-Time Error Monitor of Receiver Aircraft Based on Machine Learning Keypoint Solutions for Automated Aerial Refueling"
collection: publications
category: patents
permalink: /publication/2026-refueling-error-monitor-patent
date: 2026-08-20
venue: "U.S. Patent 12,612,177 (Appl. 18/643,534, filed April 2024). Continuation published as US 2026/0242067 A1, August 2026. Assignee: The Boeing Company"
authors: "<b>B. Kandoria</b>"
thumbnail: "research/refueling-monitor.jpg"
thumbnail_alt: "Patent drawing of a tanker aircraft refueling a receiver aircraft through a boom"
excerpt: "A physics-based run-time monitor that gives real-time confidence in an ML vision model for automated aerial refueling."
links:
  - name: "US 12,612,177 B2"
    url: "https://patents.google.com/patent/US12612177B2/en"
  - name: "US 2026/0242067 A1"
    url: "https://patents.google.com/patent/US20260242067A1/en"
citation: 'B. Kandoria, "Real-Time Error Monitor of Receiver Aircraft Based on Machine Learning Keypoint Solutions for Automated Aerial Refueling," U.S. Patent 12,612,177, The Boeing Company.'
---

Design-time performance metrics for a machine learning model depend on ground truth, so they give no assurance once the model is running in operation. This invention provides that assurance for an ML vision model used in automated aerial refueling.

A camera on the tanker images the receiver aircraft, and an ML model places keypoints on it. The monitor uses the rate of change of each keypoint, bounded by the receiver's flight envelope, to predict where each keypoint should appear in the next frame. Comparing the model's keypoints with these physics-based predictions yields a system confidence value, and the refueling boom is controlled only while that confidence exceeds a threshold.

The monitor was recommended for integration into the program's safety stack and also contributed to [FAA-sponsored AI/ML assurance research]({{ '/publication/2026-faa-ai-ml-safety-assurance' | relative_url }}).

**Links:** [US 12,612,177 B2](https://patents.google.com/patent/US12612177B2/en) · [US 2026/0242067 A1 (continuation)](https://patents.google.com/patent/US20260242067A1/en)
