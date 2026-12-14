---
title: Research
description: Early warning signals for tipping points, dynamics of cardiac arrhythmia, and human-environment systems.
nav:
  order: 1
  tooltip: What we work on
redirect_from:
  - /project/early-warning-signals/
  - /project/cardiac-dynamics/
  - /project/socio-climate/
---

# {% include icon.html icon="fa-solid fa-wave-square" %}Research

Many natural systems can change abruptly when conditions pass a threshold. Mathematicians call these changes bifurcations; they are widely known as tipping points.
We develop theory, algorithms and open-source software to understand and anticipate them, and we work with experimentalists and clinicians to apply these tools where they matter.

{% include section.html %}

## Early warning signals for tipping points
{:#early-warning-signals}

{% include figure.html image="images/theme-tipping.png" width="560px" caption="A simulated system (orange) drifts towards a tipping point. Its fluctuations grow before it collapses to a different state." %}

**The problem.** The onset of an epidemic, the collapse of an ecosystem and the start of an arrhythmia can all come with little obvious warning.

**Why it can be solved.** Close to a bifurcation, very different systems begin to behave alike. They recover more slowly from small disturbances, for example, and this leaves a signature in data.

**Our approach.** We train deep learning models on large libraries of simulated dynamical systems, so that they learn these shared signatures and can be applied to real data. The aim is to say both *that* a transition is approaching and *what kind* of transition it will be. Our methods are available in the open-source package [ewstools](https://github.com/ThomasMBury/ewstools).

{% include citation.html lookup="doi:10.1038/s42005-025-02172-4" %}
{% include citation.html lookup="doi:10.1093/bioinformatics/btae525" %}
{% include citation.html lookup="doi:10.1038/s41467-023-42020-z" %}
{% include citation.html lookup="doi:10.1073/pnas.2106140118" %}
{% include citation.html lookup="doi:10.1098/rsif.2020.0482" %}

{% include section.html %}

## Dynamics of cardiac arrhythmia
{:#cardiac-dynamics}

{% include figure.html image="images/fig_ecg_physionet.png" caption="An ECG recording (PhysioNet) showing the onset of an arrhythmia." %}

**The problem.** A heartbeat is a wave of electrical activity travelling through the heart. When that wave is disrupted, the result can be life-threatening. Wearable devices now record these rhythms for days or weeks at a time, but the mechanisms behind them are often unclear.

**Our approach.** We combine nonlinear dynamics, machine learning and long-term patient recordings to work out which mechanism produces a given arrhythmia. This work is in collaboration with cardiologists at the University of British Columbia and Weill Cornell Medicine, and physiologists at McGill University.

{% capture col1 %}
{% include figure.html image="uploads/images/monolayer_regular.gif" caption="Regular waves" %}
{% endcapture %}
{% capture col2 %}
{% include figure.html image="uploads/images/monolayer_spiral.gif" caption="A self-sustaining spiral wave" %}
{% endcapture %}
{% include cols.html col1=col1 col2=col2 %}

**How spiral waves begin.** Spiral waves of electrical activity underlie ventricular tachycardia, a dangerous arrhythmia. We use reinforcement learning to search for the ways in which they can start. The videos above, from our collaborators in the [Bub Lab](https://gil-bub.lab.mcgill.ca/), show waves in thin sheets of mouse cardiac tissue.

{% include citation.html lookup="doi:10.64898/2026.09.08.750287" %}
{% include citation.html lookup="doi:10.1161/circresaha.125.328073" %}
{% include citation.html lookup="doi:10.1371/journal.pcbi.1013935" %}
{% include citation.html lookup="doi:10.1093/jamia/ocaf069" %}
{% include citation.html lookup="doi:10.1063/5.0161210" %}
{% include citation.html lookup="doi:10.1103/PhysRevLett.130.028401" %}

{% include section.html %}

## Human-environment systems
{:#human-environment-systems}

{% include figure.html image="uploads/images/fig_model_climate.png" width="700px" caption="Feedbacks between the climate and social dynamics in a coupled model." %}

**The problem.** Models of the climate and of disease often treat human behavior as fixed. In reality, people respond to what they see and to each other, which changes the outcome.

**Our approach.** We build models in which human behavior and the natural system evolve together, and study how factors such as social norms and inequality affect where they end up.

{% include citation.html lookup="doi:10.1098/rspb.2021.1357" %}
{% include citation.html lookup="doi:10.1371/journal.pcbi.1007000" %}
{% include citation.html lookup="doi:10.1073/pnas.1704093114" %}
