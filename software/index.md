---
title: Software
description: Open-source software and interactive tools from the Bury Lab.
nav:
  order: 3
  tooltip: Open-source tools
redirect_from:
  - /dashboards/
---

# {% include icon.html icon="fa-solid fa-code" %}Software

We release our methods as open-source software, so that others can use them, check them and build on them.

{% include section.html %}

## Featured

{% include list.html component="card" data="projects" filter="group == 'featured'" %}

ECG image: record 52, [Sudden Cardiac Death Holter Database](https://physionet.org/content/sddb/), PhysioNet.
{:.center}

{% include section.html %}

## More tools

{% include list.html component="card" data="projects" filter="!group" %}
