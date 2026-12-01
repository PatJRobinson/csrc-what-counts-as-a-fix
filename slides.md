---
title: Restoring a known-working system
theme: default
class: simple-slide title-slide
transition: none
monaco: false
drawings:
  persist: false
---

# Restoring a known-working system

<div class="slide-content">
<p>Patrick Robinson<br>CSRC · 2 December 2026</p>
</div>

<img class="title-affiliation-logo" src="/uwe-logo.svg" alt="UWE Bristol" />

---
class: simple-slide quiet-question
---

<div class="slide-content">
<p>When one part of a working robot changes,<br>what can you still rely on?</p>
</div>

---
class: simple-slide
---

# The interview study

<div class="slide-content">
<p>How practitioners describe episodes of robot integration</p>
<p>A preliminary reading of one episode from P11’s interview</p>
</div>

<!--
Introduce the interview study and the analysis in your own words. Explain that the drawings are your reconstruction from the interview account. In the analysis, move between what P11 recalled doing and what you noticed in the way they described it.
-->

---
class: simple-slide quiet-question
---

<div class="slide-content">
<p>One robot, one goal, one change.</p>
</div>

<!--
I had unconsciously “demoted” the student’s account. The small project and bounded task gave me a clear example. I can use it to ask more direct questions of technically and organisationally complex episodes elsewhere in the dataset.
-->

---
class: simple-slide
---

# The scenario

<div class="slide-content">
<RobotDrawing camera="webcam" caption="Original webcam" />
</div>

<!--
A competition robot needs to detect and pick up coloured balls. The drawing is my reconstruction from P11’s account.
-->

---
class: simple-slide
---

# The scenario

<div class="slide-content">
<RobotDrawing camera="phone" caption="Swapped for an iPhone" />
</div>

<!--
P11 described trying the iPhone out of curiosity, as an “upgrade”.
-->

---
class: simple-slide
---

# And what did they see?

<div class="slide-content">
<figure class="csrc-diagram">
  <div class="csrc-row">
    <div class="camera-view"><div class="camera-frame"><span class="target detected"></span></div><span>Original webcam</span></div>
    <div class="camera-view"><div class="camera-frame"><span class="target"></span></div><span>iPhone</span></div>
  </div>
  <figcaption>Reconstruction of the visualiser</figcaption>
</figure>
</div>

<!--
The visualiser drew green circles around detected balls. After the change, there were no green circles. Pause before explaining why.
-->

---
class: simple-slide
---

# What did detection depend on?

<div class="slide-content">
<figure class="csrc-diagram">
  <div class="csrc-row">
    <div class="camera-view"><span class="target"></span><span>Round ball</span></div>
    <div class="camera-view"><span class="target distorted"></span><span>Orange region after filtering</span></div>
  </div>
  <figcaption>Schematic view of what the shape check receives</figcaption>
</figure>
<p class="csrc-trace">A dependency that became visible through something breaking.</p>
</div>

<!--
P11 described tweaking thresholds and colour ranges. Shadows and reflections changed the orange region in the camera data. The shape check depended on the region being sufficiently circular.
-->

---
class: simple-slide
---

# How did something in the environment become a target the robot could act on?

<div class="slide-content">
<div class="csrc-row" aria-label="Perception stages in order">
  <span class="csrc-step">Camera data</span><span>→</span>
  <span class="csrc-step">Colour filtering</span><span>→</span>
  <span class="csrc-step">Shape checking</span><span>→</span>
  <span class="csrc-step">Targets for planning</span>
</div>
</div>

<!--
Each stage changes what the next stage has available. That is one way the camera and the environment are coupled to the robot’s control.
-->

---
class: simple-slide
---

# Where can variation produce a categorical change?

<div class="slide-content">
<figure class="csrc-diagram">
  <div class="csrc-row" role="img" aria-label="Four orange regions become less circular. The first two have green detection rings.">
    <span class="target detected"></span><span class="target detected slight"></span><span class="target distorted"></span><span class="target more-distorted"></span>
  </div>
  <figcaption>Illustration of how detection can disappear as the input varies by degrees</figcaption>
</figure>
</div>

<!--
Use variation in floor reflectivity as an example. These shapes and the point where detection drops out are illustrative.
-->

---
class: simple-slide
---

# How did the participant understand what was happening?

<div class="slide-content">
<div class="plain-columns">
  <section><h2>My question</h2><p>“How do you decide whose fault it is in the system?”</p></section>
  <section><h2>P11’s reply</h2><p>“the way we found out was ... swapping the cameras”</p></section>
</div>
<div class="csrc-row" v-click>
  <span class="csrc-step">Camera data</span><span>←</span>
  <span class="csrc-step">Colour filtering</span><span>←</span>
  <span class="csrc-step">Shape checking</span><span>←</span>
  <span class="csrc-step">Missing green circles</span>
</div>
<p class="csrc-trace" v-after>“A stand-in for upstream integrity”</p>
</div>

<!--
I was asking about responsibility. P11 explained how they knew where to look. The visualiser let them check back towards the camera change. P11 could imagine a limit to that observation, where both cameras produced circles but the system only worked with one.
-->

---
class: simple-slide
---

# The system as it worked before

<div class="slide-content">
<div class="csrc-row"><span class="target detected" role="img" aria-label="Orange ball with a green detection ring"></span></div>
<p>“‘The system as it worked before’ can become a target shaping later decisions.”</p>
</div>

<!--
The change began as exploration. P11 recognised the assumption in the shape check and gave a practical reason to leave it alone. Reflections varied with camera position, so changing the logic would involve more shapes and uncertainty. Use that detail to explain how getting the known-working behaviour back could guide which changes were worth making.
-->

---
class: simple-slide quiet-question
---

<div class="slide-content">
<p>What becomes easier to see,<br>that I might not have seen otherwise?</p>
</div>

<!--
Return to the bounded student case and ask what this way of looking makes visible in larger projects. If mentioning P09, present the teleoperation comparison as a recollection awaiting close reading.
-->

---
class: simple-slide
---

# Appendix · Data turns into control

<div class="slide-content">
<div class="csrc-row">
  <span class="csrc-step">Arena</span><span>→</span>
  <span class="csrc-step">Sensing</span><span>→</span>
  <span class="csrc-step">Perception</span><span>→</span>
  <span class="csrc-step">Planning</span><span>→</span>
  <span class="csrc-step">Control</span><span>→</span>
  <span class="csrc-step">Robot motion</span>
</div>
<p class="csrc-trace">↳ Robot motion changes what the camera sees ↲</p>
</div>

<!--
Return to the physical loop and explain where data turns into control.
-->
