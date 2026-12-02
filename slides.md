---
title: "What counts as a fix? Early analysis from one robotics interview"
theme: default
layout: default
class: talk cover
transition: none
routerMode: hash
duration: 10min
monaco: false
drawings:
  persist: false
---

<div class="cover-event">CSRC · 2 December 2026</div>

# What counts as a fix? <span class="cover-subtitle">Early analysis from one robotics interview</span>

<p class="author">Patrick Robinson</p>
<img class="affiliation" src="/uwe-logo.svg" alt="UWE Bristol">

<!--
0:00–0:20. My starting point was reuse. A modular robot lets you replace one component and keep the others. But what if one of the parts you keep was relying on something about the part you replaced? I wanted to understand how people doing integration work figure that out.
-->

---
class: talk
---

# RQ1

<div class="centre-block">
<p class="big-question">How do integrators construct and maintain working understandings of behaviour in distributed robotics systems?</p>
<p class="study-intro">Semi-structured interviews about robot integration</p>
</div>

<!--
0:20–1:20. I ask people to walk me through an episode of robot integration. I initially gave this student’s account less weight than the industry interviews. Then I realised what its scale let me follow: one robot, one goal, one change.
-->

---
class: talk scenario
---

# The scenario

<div class="spread">
<div class="scene-copy">
<h2>The robot worked with the webcam</h2>
<p>Its task was to find and pick up coloured ping-pong balls.</p>
</div>
<RobotDrawing camera="webcam" caption="Reconstruction from P11’s interview" />
</div>

<!--
1:20–2:00. Point out the low-mounted webcam on the front of the competition robot. With this camera the robot could detect the balls. That experience gave P11 a point of comparison.
-->

---
class: talk scenario
---

# The scenario

<div class="spread">
<div class="scene-copy">
<h2>The switch<br>to an iPhone</h2>
<p>Curious about an upgrade, the student tried their phone.</p>
<p v-click class="observation">The robot stopped detecting the balls.</p>
</div>
<RobotDrawing camera="phone" caption="Reconstruction from P11’s interview" />
</div>

<!--
2:00–2:40. The change began out of curiosity. Point to the phone in the same mounting position. Ask “And what did they see?” Pause, then click.
-->

---
class: talk analysis
---

# The scenario

<h2>What did the visualiser show?</h2>
<figure class="visualiser-comparison">
<img src="/visualiser.svg" alt="Sharp green rings mark two soft orange patches in the webcam view. The iPhone shows softly shaded orange balls, faint floor shadows and reflections, and no detection rings.">
<figcaption>Schematic reconstruction from P11’s account</figcaption>
</figure>

<!--
2:40–3:00. In P11’s account, the webcam picked up less of what the light was doing. That helped here. The colour filter still produced a roughly round patch of orange. The sharp green ring was drawn by the software when it detected a target. With the iPhone those rings disappeared. What had the detector been relying on?
-->

---
class: talk analysis
---

# The analysis

<h2>What did detection depend on?</h2>
<div class="detection-table" role="table" aria-label="Illustrative paths through the detector">
<div class="detect-row labels" role="row"><span role="columnheader">Physical object</span><span role="columnheader">After colour filtering</span><span role="columnheader">After shape checking</span></div>
<div class="detect-row" role="row"><span role="cell"><i class="sample ball"></i>Round ball</span><span role="cell"><i class="sample"></i>Round region</span><span role="cell"><i class="sample ring"></i>Target detected</span></div>
<div class="detect-row" role="row"><span role="cell"><i class="sample ball"></i>Same ball</span><span role="cell"><i class="sample broken"></i>Partial region</span><span role="cell">No target for planning</span></div>
</div>
<p class="footnote">For a ball to become a target, its image had to leave a sufficiently round orange region after filtering.</p>

<!--
3:00–4:30. How did something in the environment become a target the robot could act on? Read across each row. P11 recalled adjusting HSV thresholds and colour ranges. With reflections or shadows the filter could pass a different outline to the shape check. Where can variation produce a categorical change? Floor reflectivity can vary by degrees, but a target either reaches planning or drops out. These shapes are illustrative. The shape check had always depended on how the camera saw the arena. With the webcam, that dependency was easy to miss. So if we wanted detection back, what should we change?
-->

---
class: talk closing
---

# I asked whose fault it was. P11 told me how they found out.

<div class="dialogue">
<div><span>My question</span><p>“How do you decide whose fault it is in the system?”</p></div>
<div v-click><span>P11</span><p>“the way we found out was ... swapping the cameras”</p></div>
<div v-after><span>P11</span><p>“with this camera, the rest of the algorithm works. With this one, it doesn’t.”</p></div>
</div>

<!--
4:30–7:00. Read my question. Pause, then click to reveal P11’s reply. I was asking how they decided which part ought to change. At first I felt I hadn’t got a clear answer. Reading it back, I realised what swapping the cameras had settled for them. They knew this algorithm had worked with the webcam. When I asked about changing the shape check, they explained why they had left it alone. The reflections varied with camera position. How many different shapes would it have to accept?

The failure depended on the camera, the reflections and what the shape check expected. But only one thing had changed since it worked. I started wondering what that does to the way people describe a fault.
-->

---
class: talk
---

# A hypothesis to take to the other interviews

<div class="centre-block">
<p class="big-question">When does ‘it stopped working when we changed the camera’ become ‘the camera is where the issue lies’?</p>
<p class="big-question">When does getting back to “how it worked before” count as a fix?</p>
</div>

<!--
7:00–9:20. In an iterative workflow, each experiment gives you a before and an after. A camera swap can expose a sensing dependency that was there all along. Swapping back can localise the failure even while attribution is open. Should the colour filter cope with the new image? Should the shape check accept more shapes? My hypothesis is that this way of working can favour accounts of fault localisation. Once the previous behaviour becomes the measure of a fix, you can have good grounds to stop there.

I started out thinking this small project might tell me less. Now it’s changed what I’ll listen for in the larger ones. When someone says “it worked until we added this”, how does that shape what they investigate, what they change and what they leave alone?
-->

---
class: talk appendix
---

# Appendix

<div class="centre-block">
<h2>Data turns into control.</h2>
<div class="loop">Environment &nbsp;→&nbsp; Sensing &nbsp;→&nbsp; Perception &nbsp;→&nbsp; Planning &nbsp;→&nbsp; Control &nbsp;→&nbsp; Motion</div>
<p class="return-path">Robot motion changes what the camera sees.</p>
</div>

<!--
Optional discussion. Robotics gives us a tangible setting in which sensing, interpretation and physical action depend on one another. A local improvement can undermine the task the whole arrangement exists to perform.
-->
