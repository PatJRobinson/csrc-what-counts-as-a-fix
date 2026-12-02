# What counts as a fix? · Speaker notes

CSRC · 2 December 2026. Aim to finish slide 8 at 9:20. Slide 9 is for discussion.

Excerpts beneath each slide refer to *P11 — Restoring a known-working system* (30 November 2026), with line numbers in `p11.md`. They are my memo wording unless labelled as P11’s words.

## 1 · What counts as a fix? · 0:00–0:20

- Camera swap · what did the software rely on?

  Start with reuse. A modular robot lets you swap a camera and keep the software. But robots are highly coupled to the physical environment. What if that software depended on something about the old camera that nobody had needed to spell out?
- One interview · what counted as working again?

  Introduce this as an early reading of one interview. I’m interested in how the person doing the swap worked out what counted as getting the robot working again.

**Memo · line 13**

> an unstated/unexpected dependency which became visible through something breaking, and had to be understood in the recovery.

## 2 · RQ1 · 0:20–1:20

- Read RQ1 aloud

  Give RQ1 in full. “How do integrators construct and maintain working understandings of behaviour in distributed robotics systems?”
- Interview · walk through one episode

  In semi-structured interviews I ask people to walk me through an episode of integration. Here I’m working from the student’s recollection of what happened.
- One robot, one goal, one change

  I initially gave the student’s account less weight than the industry interviews. Its small scale turned out to be what let me follow a decision all the way through. **One robot, one goal, one change.**

**Memo · line 11**

> It's still one perspective, subject to recall, and presented retrospectively, so the usual caveats still apply.

> It's one robot, one goal and one change.

## 3 · The robot worked with the webcam · 1:20–2:00

- Point to webcam · pick up coloured balls

  Point to the camera on the front of the robot. The competition task was to find and pick up coloured ping-pong balls.
- Webcam + algorithm · working baseline

  Establish what P11 already knew from experience. With this webcam and this perception algorithm, the robot could detect the balls. That combination gives the student a point of comparison later.

**Memo · line 11**

> a competition robot that needs to detect and pick up coloured balls.

## 4 · The switch to an iPhone · 2:00–2:40

- Point to iPhone · curiosity about an upgrade

  Point out the phone. P11 was curious whether it would be an upgrade. Detection was already working when they decided to experiment.
- “And what did they see?” **Pause, then click.**

  Ask “And what did they see?” **Pause, then click.** The robot stopped detecting the balls. How did P11 know?

**Memo · line 13**

> driven by curiosity, they decided to "upgrade" the camera by replacing the original webcam with an iPhone.

## 5 · What did the visualiser show? · 2:40–3:00

- Left · green ring means target detected

  Point to a green ring on the left. The camera supplied the image. The software added a ring when it detected a target.
- Right · same ball, no ring

  Point to the same ball on the right. In P11’s account the iPhone picked up shadows and reflections the webcam had been less sensitive to. The ball was still there, but the ring disappeared. What had detection depended on?

**Memo · lines 13 and 15**

> a visualisation tool which draws green circles around detected targets, and after the change, there were no green circles.

> its limitations in detecting weaker shadows and reflections.

## 6 · What did detection depend on? · 3:00–4:30

- Top row · colour filter → shape check → target

  Follow the top row. The colour filter selects an orange region. If that region is round enough, the shape check passes a target to planning.
- Bottom row · reflections distort the orange region

  Follow the bottom row. The physical ball stays round. Shadows and reflections can change which pixels pass the filter, so the region reaching the shape check can have a different outline. P11 recalled trying thresholds and colour ranges.
- Planning · target present or absent

  Floor reflectivity can vary by degrees. For planning, the change is categorical: there is a target or it drops out. A dependency between the camera, the light in the arena and the algorithm became visible through the failure.
- Ask “What should we change?” **Pause.**

  Ask “If we wanted detection back, what should we change?” Give people a moment to consider the camera, the filter and the shape check.

**Memo · line 13**

> the shape of the orange regions became distorted and decidedly non-circular because of the shadows and reflections.

## 7 · I asked whose fault it was. P11 told me how they found out. · 4:30–7:00

- Read my question. **Pause, then click.**

  Read my question aloud. **Pause, then click** for P11’s reply. At first I felt I hadn’t got a clear answer about which component ought to change.
- Swap comparison · trace the missing target back

  On rereading, I heard what the swap had settled for P11. One camera worked with this algorithm. The other didn’t. That comparison gave them somewhere to look. They could follow the missing target back through the processing chain to the change they had made.
- Shape logic · which outlines should count?

  Bring in my follow-up about the shape logic. P11 recognised its assumption of circularity. Reflections varied with camera position, so accepting other shapes would mean deciding which ones ought to count across those positions.
- “Worse” in this setup · where to intervene?

  This changed how I heard P11 calling the iPhone “worse”. They could understand the interaction and still judge the camera by how well it worked in the existing arrangement. Where the failure appeared and which part should be redesigned were two distinct questions.

**Memo · P11’s words, lines 31 and 41**

> the way we found out was ... swapping the cameras

> didnt use that because the reflections depended on the position of the camera

**Memo · my reading, line 96**

> You can recognise the assumption but realise that changing it requires more work and uncertainty, like P11 did, and therefore prefer changing something else that restores baseline functionality.

## 8 · A hypothesis to take to the other interviews · 7:00–9:20

- Return to first question · one change, before and after

  Return to the first question on screen. The behaviour depended on an unspoken sensing assumption, yet the camera was the one thing P11 had just changed. Iterating from a working robot gives each experiment a before and an after.
- Hypothesis · fault localisation vs attribution

  Offer the hypothesis tentatively. When behaviour depends on the environment in ways that are hard to see, that experimental history may favour accounts of **fault localisation**. It can tell someone where to intervene while **fault attribution** across the interacting parts remains open.
- Return to title · restore what worked before

  Return to the title. The change began in curiosity. Once detection failed, “the system as it worked before” supplied a concrete criterion for a fix. Recovering that behaviour could be sufficient reason to stop.
- Other interviews · “it worked until we added this”

  Close the loop on choosing the student. I now have a question to take into the larger projects. When someone says “it worked until we added this”, what does that lead them to investigate, and which parts do they leave alone? Look for cases that complicate that reading too.

**Memo · lines 84, 54 and 11**

> This narrative appears to bias against whichever component was the last to change

> "the system as it worked before" can become a target shaping later decisions.

> when analysing episodes in larger organisations with more technically complex projects through this lens, what becomes easier to see, that I might not have seen otherwise?

## 9 · Appendix · Data turns into control · Optional discussion

- Trace the ball · light → perception → action

  Trace one ball around the loop. Light from the arena reaches the camera. Perception turns part of the image into a target. Planning and control can then use that target to move the robot.
- Close the loop · movement changes what the camera sees

  Follow the return path. Moving the robot changes the camera’s position, which changes what it sees. That is how a property of the floor can matter to the robot’s next action.

**Memo · line 13**

> the data coming in to the robot is transformed into commands, and then control

> it has a coupling with the sensor and the environment itself.
