---
permalink: /
title: "About"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

I am an Autonomy Engineer in Research & Development at **SkyGrid, A Boeing Company**, in Austin, TX. I work on making autonomous aircraft verifiably safe: predicting how uncertain an aircraft's trajectory really is, detecting conflicts with weather and other traffic before and during flight, and giving machine learning components guarantees that hold at run time, not only at design time.

Before SkyGrid, I spent three years at **Boeing**: first as a GNC engineer verifying flight control requirements for the 777X, then in the Engineering Career Fellowship Program with rotations in AI technologies, AI certification and safety, assured-autonomy perception for DARPA's LINC program at Aurora Flight Sciences, and F/A-18 GN&C. I hold B.S. degrees in Aerospace Science and Engineering and Mechanical Engineering from the **University of California, Davis**, and represent SkyGrid on the SAE G-34 committee on AI in aviation.

**Research interests:** assured autonomy for safety-critical aerospace systems; uncertainty quantification and state estimation for trajectory prediction; run-time assurance and safety monitoring of machine learning components; guidance, navigation, and control; certification of AI/ML in aviation.

## Research highlights

<div class="entry-list">
{% for h in site.data.highlights %}
  {% include entry-row.html entry=h %}
{% endfor %}
</div>

See all [papers, reports, and patents]({{ base_path }}/publications/), my [experience]({{ base_path }}/experience/), and earlier [engineering projects]({{ base_path }}/projects/).

## News

<ul class="news">
{% for n in site.data.news %}
  <li><span class="news__date">{{ n.date }}</span> {{ n.text | markdownify | remove: '<p>' | remove: '</p>' | strip | replace: 'href="/', 'href="__BASE__/' | replace: '__BASE__', base_path }}</li>
{% endfor %}
</ul>
