# Research notes. Learn AR with SPECS Round 3

Checked 2026-12-23 from the official Devpost pages and the sources below.
This file records what was verified, what changed between rounds, and what
the prototype deliberately does not claim.

## Official facts verified

- Event: Learn AR with SPECS, Round 3. Sponsor Snap Inc., administrator Devpost.
- Registration and submission: December 22, 2026 10:00 am Eastern to
  January 25, 2027 5:00 pm Eastern. Judging January 26 to February 2, 2027.
  Winners on or around February 4, 2027.
- Prizes: $2,500 total. First $1,250, second $750, third $500, cash.
  Winners get a Devpost newsletter and social feature. Every eligible
  submission gets a Devpost Learn badge and a Discord role.
- No SPECS hardware required. Everything runs in the Lens Studio preview
  on a laptop. A computer that runs Lens Studio, Node.js and Git, and a
  coding agent that supports skills are required.
- What to build: a new Lens for SPECS, planned with the Devpost Learn
  skill pack and built by an AI coding agent through CLAD in Lens Studio
  via the Lens Studio MCP. New project started during the submission
  period. Old ideas are fine, old code is not.
- What to submit: a public YouTube demo video under 2 minutes with a
  screen recording of the Lens Studio preview, a repo on GitHub, GitLab
  or Bitbucket with the Lens Studio project files and the devpost folder
  of planning docs in the repo root, and a short description of what the
  Lens does, who it is for, and what was learned. Reviewers will not clone
  or run the project, so the video has to show it working.
- Skill pack install command from the official page:
  `npx skills add challengepost/learn-specs --all -y`, then say
  "Run the plan-lens skill."
- Live sessions listed: Before It Ships, Friday January 8 at 11 am ET,
  walking through Round 2 winners and giving idea feedback. Will It Ship,
  Thursday January 21 at 11 am ET, reviewing projects in progress against
  the judging criteria.
- Eligibility: age of majority where the entrant resides. Not open to
  residents of Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea,
  or comprehensively OFAC sanctioned countries, among other exclusions.
  Nigeria is not on the excluded list in the rules checked.
- Participant count: a prior check put Round 3 at about 165 participants
  at that time. That number moves as people join and was not re-verified
  as a final count here. Round 1 shipped 218 Lenses from a much larger
  registration pool, so expect real competition for three cash places.

## Rubric, Round 3

Stage one is pass or fail on required tools and submission requirements.
Stage two uses three equally weighted criteria:

1. Design. Does the project deliver a complete, coherent product
   experience, not just a technical proof of concept?
2. Innovation or Idea. How creative and novel is the concept, and does
   it differ from existing concepts?
3. Presentation. Does the video clearly demonstrate the project working
   end to end, and does the pitch communicate the problem, the audience,
   and why it matters?

Note the change: Round 1 judging listed four criteria including technical
implementation. Round 3 rules list three. Design coherence and a clear
two minute video carry as much weight as novelty, so the concept needs a
complete loop a judge can follow in one viewing.

## What good AR means in this brief

The official page says most first tries end up as a website floating in
front of your face, and names three tests: it shares your view, it draws
in the world, and it leaves your body free. Knotwise was picked to pass
all three in one sentence: both hands are busy with a rope, so the
instruction has to live on the rope and advance without a phone.

## Past winners and nearby work, and what to avoid copying

Round 1 winners, from Devpost announcements and the Round 1 gallery:

- First, Footlight by Marc Donovici. Floor lines at step length plus a
  beat, for Parkinson's freezing in gaps and turns.
- Second, SkyHangar by Sandro Gelenidze. Look up, tap an aircraft, pull
  it into your hands.
- Third, AcousticMirror by Sanskar Tiwari and Shambhavi Patil. Spatial
  AR makes sound reflections visible and guides exact panel placement.

Round 1 shipped 218 Lenses, narrowed to a top 10, with the SPECS team
picking the top 3. Devpost reported 79 percent of Round 1 builders had
never opened Lens Studio before, which says the bar is idea and design
clarity more than prior Lens craft.

Other Snap learning and training winners seen in research, also avoided
as direct lanes: CPR coaching with hand placement and rhythm feedback,
electronics breadboard tutoring, chemistry element scanning and atom
collecting, and spatial trivia from captured objects. Knotwise sits
outside those lanes. It is a manual skill with a checkable end state,
which gives the demo video a clear before and after.

Winner pattern worth learning from, without copying any project:

- One person, one moment, one job. Footlight is a freeze in a doorway,
  not a general health platform.
- The AR element is the product. Remove the glasses and the idea dies.
- The end state can be seen. A step taken, a panel placed, a knot checked.
- The video can show the whole loop in under two minutes.

## SPECS design guidance used

From Snap design documentation for SPECS:

- Default content distance about 110 cm, near field about 60 cm.
- Minimum target size 3.5 cm at 110 cm and 2.5 cm at 60 cm, with at
  least 0.5 cm gap between targets. The targetCheck function in core.js
  enforces these minimums and is covered by tests.
- Additive display. Black renders transparent, so light luminous
  elements sit on the world and dark panels do not work the way they do
  on a phone. White brightness should stay restrained.
- Centre content in the field of view, keep detailed content near the
  comfortable focus distance, avoid steep neck angles, and guide users
  to anything out of view instead of adding more panels.
- Hands are the primary interface, with voice and object or body
  tracking as hands free options. Knotwise plans pinch when a hand is
  free and short voice words when both hands hold the rope.

## Concept choice

Knotwise. A hands busy knot coach for sailors, climbers, anglers and
campers.

Why it fits the rubric:

- Design: one instruction at a time, one pulsing anchor on the rope,
  three large choices, a visible check at the end, mastery that points
  at the weakest knot. A complete loop, not a tech demo.
- Innovation: knot tying is a sequence skill where the hands are the
  interface and a phone is actively in the way. The spatial quiz mode,
  picking the next move from memory at the anchor, turns watching into
  recall.
- Presentation: tie a bowline wrong, get corrected at the exact step,
  tie it right, show the tail inside the loop. That story fits in two
  minutes with the preview recording the rules require.

## Honest limits

- This prototype is a static web simulation of the lesson logic. It is
  not a Lens, has not run in Lens Studio, and no SPECS hardware was used.
- Rope and hand tracking are not solved here. In the Lens build, anchors
  would need hand tracking, scene understanding, or a simpler fixed
  workspace setup, and that choice has to be tested in the preview.
- Voice advance is planned, not implemented in this page.
- Knot instruction carries safety weight. The Lens must teach checks and
  must not present itself as a substitute for a human check before life
  safety use.
- Not registered, not deployed as an entry, not submitted. The skill
  pack, CLAD build, preview video and repo submission are still to do.

## Sources

- Official event page, Round 3: https://learn-specs.devpost.com/
- Official rules, Round 3: https://learn-specs.devpost.com/rules
- Round 1 project gallery: https://learn-specs-10-26.devpost.com/project-gallery
- Round 1 updates: https://learn-specs-10-26.devpost.com/updates
- Devpost Round 1 winners post: https://www.linkedin.com/posts/devpost_the-round-1-winners-of-learn-ar-with-specs-activity-7531023840169172993-JxmK
- Lens Studio hackathons index: https://docs.lensstudio.com/resources/community/hackathons
- Design for SPECS: https://docs.lensstudio.com/design/specs
- Snap design best practices: https://developers.snap.com/spectacles/best-practices/design-for-spectacles/design-best-practices
- Snap positioning and sizing content: https://developers.snap.com/spectacles/best-practices/design-for-spectacles/positioning-sizing-content
- Snap introduction to spatial design: https://developers.snap.com/spectacles/best-practices/design-for-spectacles/introduction-to-spatial-design


## Addendum, universal build pass, 2026-12-23

### A direct lane competitor already exists

Knot Master AR, published on Devpost 2026-11-09, is a SPECS knot and
necktie tutor: life sized 3D spline ropes floating at chest height, voice
advance through the SPECS speech module, a 360 degree turntable, scrubbing,
built in Lens Studio with CLAD and the Spectacles Interaction Kit. Source:
https://devpost.com/software/ar-knots-and-ties-simiultor

That changes the pitch. Judges may already have seen a beautiful floating
3D rope to copy, and phone competitors go further on library size: Knots 3D
claims 250 knots, Knot Wiki claims 450 plus with phone AR, Knottie and
Knot IQ offer rotatable 3D with scrubbing and left hand modes. Knotwise
cannot win on model fidelity or catalogue size, and should not try.

The defensible difference is coaching the rope in your own hands:

- Pick by job, not knot name, because beginners know the job.
- One move at a time, with a wrong move diagnosed at the exact crossing.
- Quiz recall from memory, then a drill built only from your own misses.
- A final inspection of your finished knot against visible signs before
  it counts. Watching a model never checks your knot. This does.

Nothing from Knot Master AR was copied. No spline engine, no turntable, no
necktie lane. The lesson, diagnosis, drill and inspection logic here is
original to this prototype.

### Round 2 winners were not published in sources checked

Round 2 closed 2026-12-07 with winners due around 2026-12-17, and the
official Round 3 page says the January 8 session walks through Round 2
winners. Search results on 2026-12-23 still showed Round 2 winners as to
be decided, so no Round 2 winner names are claimed here. Attend or watch
the January 8 session before finalising the Lens design, and re-check the
gallery then.

### Rubric confirmation

The official Round 3 page confirms three equally weighted criteria, Design,
Innovation or Idea, and Presentation, a demo video under 2 minutes, and
that reviewers will not clone or run the project. The video is the product
as far as judging goes, so the Lens demo must show a wrong move corrected
and a finished knot inspected, not just a menu tour.

## Super cycle addendum, 23 December 2026

Round 1 winners rechecked: Footlight first, SkyHangar second, AcousticMirror
third. The shared thread is guidance placed in the world where the task
already is. AcousticMirror recomputes reflection points from head position
every frame and guides panel placement onto the wall. Footlight puts step
lines on the floor. None of them float a phone screen in front of the face.

What changed in the build because of that:

- Anchor plan in core. Every lesson step now exports its spatial anchor
  label and target size, checked against the SPECS minimum at arm length.
  That is the spec the Lens build starts from, and it is testable now.
- Rope maths and load check depth page. Tail length from rope diameter,
  knot efficiency derating with rounded down reference figures, and a load
  margin verdict that refuses thin setups. Estimates labelled as estimates.
- Spaced review from mastery. Weak knots return tomorrow, strong ones
  stretch to two weeks, so practice is scheduled by evidence, not habit.

Still not claimed: no Lens Studio project, no CLAD build, no hand or rope
tracking, no hardware. The video has to prove the Lens in the preview.
