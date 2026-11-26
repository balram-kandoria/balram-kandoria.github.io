---
layout: archive
title: "Experience"
permalink: /experience/
author_profile: true
# Entry types: icon (Font Awesome 6 solid name) and label for the Type filter
kinds:
  - key: work
    label: "Roles"
    filter_label: "Roles"
    icon: briefcase
  - key: research
    label: "Student research"
    filter_label: "Student research"
    icon: flask
  - key: education
    label: "Degree"
    filter_label: "Education"
    icon: graduation-cap
  - key: course
    label: "Course"
    filter_label: "Courses"
    icon: book-open
  - key: talk
    label: "Presentation"
    filter_label: "Presentations"
    icon: microphone
  - key: service
    label: "Service"
    filter_label: "Service"
    icon: people-group
  - key: award
    label: "Award"
    filter_label: "Awards"
    icon: award
  - key: venture
    label: "Venture"
    filter_label: "Ventures"
    icon: chart-line
# Topic tags used in _data/experience.yml
filters:
  - key: research
    label: "Research"
  - key: autonomy
    label: "Autonomy"
  - key: safety
    label: "Safety & certification"
  - key: ai
    label: "AI / ML"
  - key: gnc
    label: "GN&C"
  - key: hardware
    label: "Hardware & test"
  - key: business
    label: "Business"
---

{% include base_path %}
{% assign entries = site.data.experience | sort: "sort" | reverse %}

<div class="tl-wrap">
  <p>Roles, research, education, presentations, service, and awards, newest first. Select an entry to see details, or filter by type or topic. A complete record is in my <a href="{{ base_path }}/cv/">CV</a>.</p>

  <div class="tl-controls">
    <div class="tl-filter-rows">
      <div class="tl-filters" role="group" aria-label="Filter by type">
        <span class="tl-filters__label">Type</span>
        <button type="button" class="tl-filter is-active" data-filter="all" aria-pressed="true">All</button>
        {% for k in page.kinds %}{% assign n = entries | where: "kind", k.key | size %}{% if n > 0 %}<button type="button" class="tl-filter tl-filter--{{ k.key }}" data-filter="type-{{ k.key }}" aria-pressed="false"><i class="fas fa-{{ k.icon }}" aria-hidden="true"></i> {{ k.filter_label | default: k.label }}</button>{% endif %}{% endfor %}
      </div>
      <div class="tl-filters" role="group" aria-label="Filter by topic">
        <span class="tl-filters__label">Topic</span>
        {% for f in page.filters %}<button type="button" class="tl-filter" data-filter="{{ f.key }}" aria-pressed="false">{{ f.label }}</button>{% endfor %}
      </div>
    </div>
    <div class="tl-expand">
      <button type="button" data-expand="open">Expand all</button>
      <button type="button" data-expand="close">Collapse all</button>
    </div>
  </div>
  <p class="tl-status" aria-live="polite"></p>

  <ol class="tl">
    {% for e in entries %}{% include timeline-item.html item=e labels=page.filters kinds=page.kinds sub=false %}{% endfor %}
  </ol>
</div>

<script src="{{ base_path }}/assets/js/experience.js" defer></script>

<h2 id="skills">Technical Skills</h2>
<ul class="xp-list">
  <li><b>Estimation &amp; control:</b> Kalman filtering, data fusion, moving horizon estimation, model predictive control (MPC), LQR, model reference adaptive control (MRAC), Lyapunov stability analysis, forward and backward reachability analysis, multi-agent systems, 3-DOF / 6-DOF simulation.</li>
  <li><b>Safety &amp; certification:</b> STPA, FTA, FMEA, run-time assurance, requirements-based V&amp;V, model-based design.</li>
  <li><b>Programming:</b> Python, C, C++, MATLAB/Simulink, R, ROS 2, gRPC, Linux, LaTeX.</li>
  <li><b>Engineering tools:</b> SolidWorks, Siemens NX, CATIA, Fusion 360, Nastran/Patran, XFOIL, LabVIEW, Teamcenter.</li>
  <li><b>Hardware:</b> NVIDIA Jetson Orin, Arduino, Raspberry Pi, IMUs, strain gauges, camera calibration, oscilloscopes, machine shop fabrication.</li>
</ul>
