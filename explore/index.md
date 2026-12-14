---
title: Explore
description: Interactive models of bifurcations, cardiac dynamics and early warning signals.
nav:
  order: 3.5
  tooltip: Interactive models
---

# {% include icon.html icon="fa-solid fa-compass" %}Explore

This page presents interactive versions of models that we use in our research and teaching. Each includes several examples, and the parameters can also be varied directly.

- [Circle map and Arnold tongues](#circle-map)
- [Cardiac restitution and alternans](#restitution)
- [Critical transition in a harvested population](#may-harvesting)
- [Subcritical Hopf bifurcation](#subcritical-hopf)

{% include section.html %}

## Circle map and Arnold tongues
{:#circle-map}

The **circle map** is a simple model of an oscillator subject to periodic stimulation, such as a spontaneously beating heart cell that receives regular electrical pulses.

{% comment %} MathJax loads only if some paragraph has math and no bold or italic text, so keep this one plain {% endcomment %}
The map gives the phase of the oscillator, $\phi$, from one stimulus to the next. The parameter $\tau$ is the phase shift between stimuli, and $b$ is the strength of the stimulus.

The colored regions of the parameter plane are known as **Arnold tongues**. Within each region, the long-term orbit is periodic with period $N$.

{% include demo.html src="explore/demos/circle-map.html" title="Circle map and Arnold tongues" %}

{% include button.html link="explore/demos/circle-map.html" text="Open full screen" icon="fa-solid fa-up-right-from-square" flip=true style="bare" %}
{:.center}

{% include section.html %}

## Cardiac restitution and alternans
{:#restitution}

The duration of a cardiac action potential (APD) depends on the preceding diastolic interval (DI), the time available for recovery. This relationship is called the **restitution curve**. Here a cell is stimulated at a fixed pacing interval, $t_s$.

If the restitution curve is sufficiently steep, a constant APD becomes unstable and long and short action potentials alternate. This pattern, called **alternans**, has been linked to the onset of dangerous arrhythmias.

{% include demo.html src="explore/demos/restitution.html" title="Cardiac restitution and alternans" %}

{% include button.html link="explore/demos/restitution.html" text="Open full screen" icon="fa-solid fa-up-right-from-square" flip=true style="bare" %}
{:.center}

{% include section.html %}

## Critical transition in a harvested population
{:#may-harvesting}

This model describes a population of size $V$ that is harvested at a slowly changing rate, $h$. As $h$ increases, the stable equilibrium at high population density disappears at a **fold bifurcation**, and the population collapses.

The lower plots show two **early warning signals**: the variance and lag-1 autocorrelation of fluctuations about the trend. Both are expected to increase as the bifurcation approaches, because the system recovers more slowly from perturbations.

{% include demo.html src="explore/demos/may-harvesting.html" title="Critical transition in a harvested population" %}

{% include button.html link="explore/demos/may-harvesting.html" text="Open full screen" icon="fa-solid fa-up-right-from-square" flip=true style="bare" %}
{:.center}

{% include section.html %}

## Subcritical Hopf bifurcation
{:#subcritical-hopf}

At a **Hopf bifurcation**, an equilibrium loses stability and oscillations arise. In the *supercritical* case, the amplitude of the oscillations increases continuously from zero. In the *subcritical* case, the system moves abruptly to large-amplitude oscillations. Just before a subcritical bifurcation, the equilibrium coexists with a stable limit cycle, and a sufficiently large perturbation can move the system from one to the other.

{% include demo.html src="explore/demos/subcritical-hopf.html" title="Subcritical Hopf bifurcation" %}

{% include button.html link="explore/demos/subcritical-hopf.html" text="Open full screen" icon="fa-solid fa-up-right-from-square" flip=true style="bare" %}
{:.center}
