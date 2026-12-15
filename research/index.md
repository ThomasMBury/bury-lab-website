---
title: Research
description: Early warning signals for tipping points, cardiac dynamics and arrhythmia, and mathematical biology.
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
We develop theory, algorithms and open-source software to understand and anticipate them, from the collapse of ecosystems to the onset of cardiac arrhythmias.
We also build mechanistic models of biological systems, in which the equations represent specific physiological processes, and test them against data.
Throughout, we work with experimentalists and clinicians to apply these tools where they matter.

{% include section.html %}

## Early warning signals for tipping points
{:#early-warning-signals}

{% include figure.html image="images/heart_transition.png" width="800px" alt="Three plots against beat number. The time between beats is steady at first, then alternates with growing amplitude. The variance and the predicted probability of period doubling both rise sharply before the bifurcation." caption="One experiment in which a cluster of chick heart cells passes through a bifurcation after treatment with a drug. The regular beat gives way to alternating long and short intervals (top). Beforehand, the variance of the fluctuations rises (middle), and our deep learning classifier predicts the correct type of bifurcation, period doubling (bottom). Redrawn from [Bury et al. (2023)](https://doi.org/10.1038/s41467-023-42020-z), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)." %}

**The problem.** The onset of an epidemic, the collapse of an ecosystem and the start of an arrhythmia can all come with little obvious warning.

**What theory offers.** Close to many types of bifurcation, a system recovers more slowly from small disturbances. This can leave a signature in data, such as rising variance, that is shared by very different systems.

**Why it is difficult.** Not every abrupt change has an early warning signal. Some are caused by a large disturbance or a rapid change in conditions, rather than by the gradual approach to a bifurcation. Even when a signal is present, it can be hidden by noise or limited data, and similar trends can arise for other reasons.

**Our approach.** We train deep learning models on large libraries of simulated dynamical systems, so that they learn these shared signatures, and we test them on data from experiments and natural systems. We aim to determine when a transition can be anticipated, what type it is likely to be, and where these methods fail. Our methods are available in the open-source package [ewstools](https://github.com/ThomasMBury/ewstools).

**Current directions.** We are working to make these classifiers interpretable, so that we can see which features of the data they use, and to build shared benchmark datasets on which different methods can be compared. We are also extending the approach to spatial and network data, to transitions that are not caused by bifurcations, and to applications beyond ecology and the climate, including epileptic seizures and instabilities in fluid flows.

{% include citation.html lookup="doi:10.5194/egusphere-2026-2223" %}
{% include citation.html lookup="arxiv:2509.02201" %}
{% include citation.html lookup="doi:10.1038/s42005-025-02172-4" %}
{% include citation.html lookup="doi:10.1093/bioinformatics/btae525" %}
{% include citation.html lookup="doi:10.1038/s41467-023-42020-z" %}
{% include citation.html lookup="doi:10.1073/pnas.2106140118" %}
{% include citation.html lookup="doi:10.1098/rsif.2020.0482" %}

{% include section.html %}

## Cardiac dynamics and arrhythmia
{:#cardiac-dynamics}

{% include figure.html image="images/fig_ecg_physionet.png" alt="ECG trace in which regular, evenly spaced heartbeats give way to rapid, irregular oscillations." caption="An ECG recording (PhysioNet) showing the onset of an arrhythmia." %}

**The problem.** A heartbeat is a wave of electrical activity travelling through the heart. When that wave is disrupted, the result can be life-threatening. Wearable devices now record these rhythms for days or weeks at a time, but the mechanisms behind them are often unclear.

**Our approach.** We combine nonlinear dynamics, machine learning and long-term patient recordings to work out which mechanism produces a given arrhythmia. This work is in collaboration with cardiologists at the University of British Columbia and Weill Cornell Medicine, and physiologists at McGill University.

{% capture col1 %}
{% include figure.html image="uploads/images/monolayer_regular.gif" alt="Video of regular waves of electrical activity crossing a sheet of cardiac tissue." caption="Regular waves" %}
{% endcapture %}
{% capture col2 %}
{% include figure.html image="uploads/images/monolayer_spiral.gif" alt="Video of a spiral wave of electrical activity rotating in a sheet of cardiac tissue." caption="A self-sustaining spiral wave" %}
{% endcapture %}
{% include cols.html col1=col1 col2=col2 %}

**How spiral waves begin.** Spiral waves of electrical activity underlie ventricular tachycardia, a dangerous arrhythmia. We use reinforcement learning to search for the ways in which they can start. The videos above, from our collaborators in the [Bub Lab](https://gil-bub.lab.mcgill.ca/), show waves in thin sheets of mouse cardiac tissue.

**Stopping arrhythmias.** We are also studying how arrhythmias end, both in models, where reinforcement learning can search for stimulation protocols that terminate them, and in long-term patient recordings, where we examine the dynamics around the spontaneous termination of ventricular tachycardia.

{% include citation.html lookup="doi:10.64898/2026.09.08.750287" %}
{% include citation.html lookup="doi:10.1093/jamia/ocaf069" %}
{% include citation.html lookup="doi:10.1063/5.0161210" %}
{% include citation.html lookup="doi:10.1103/PhysRevLett.130.028401" %}

{% include section.html %}

## Mathematical biology
{:#mathematical-biology}

{% include figure.html image="images/phase_resetting.png" width="1000px" alt="Three panels: microscope images of two connected cell clusters, a graph of cycle length against the phase of the stimulus, and a colored map of the period of the predicted rhythm." caption="Left: light-sensitive cells (green) are used to stimulate a cluster of heart cells derived from human stem cells. Middle: the effect of a stimulus on the cycle length depends on when it is applied (black, experiment; red, fitted curve). Right: a model based on this curve predicts the rhythm that results from periodic stimulation; colors show its period, with 0 for aperiodic or longer-period rhythms. Adapted from [Diagne et al. (2026)](https://doi.org/10.1371/journal.pcbi.1013935), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)." %}

**The problem.** Living systems involve many interacting processes, and experiments can usually observe only some of them at once. It is therefore difficult to determine which mechanism produces a given behavior.

**Our approach.** We build mechanistic models, in which the equations represent specific biological processes, and test them against experimental data. The models can then be used to explain observations and to predict the effect of an intervention. Recent examples include T-World, a model of the human ventricular cardiomyocyte developed by an international team, and a study of how heart cells derived from human stem cells respond to stimulation.

{% include citation.html lookup="doi:10.1161/circresaha.125.328073" %}
{% include citation.html lookup="doi:10.1371/journal.pcbi.1013935" %}

{% include section.html %}

## Earlier work: human behavior in climate and disease
{:#human-behavior}

Models of the climate and of disease often treat human behavior as fixed. In earlier work, we studied models in which behavior and the natural system evolve together, including the effects of social norms and inequality on climate change mitigation, and the dynamics of vaccinating behavior.

{% include citation.html lookup="doi:10.1098/rspb.2021.1357" %}
{% include citation.html lookup="doi:10.1371/journal.pcbi.1007000" %}
{% include citation.html lookup="doi:10.1073/pnas.1704093114" %}
