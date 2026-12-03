---
title: "PDCA and Agile Sprints: One Control Loop, Two Time Scales"
slug: pdca-agile-sprints-regulated-development
description: "Sprint planning, daily execution, review and retrospective are the PDCA cycle at sprint speed. What agile ceremonies often lack is the evidence discipline of the check phase; what quality systems often lack is the cadence. Connected deliberately, they deliver both."
hero: https://beeneo.biz/blog/assets/heroes/optimization-loops-fine-tuning-after-go-live.jpg
url: https://beeneo.biz/blog/pdca-agile-sprints-regulated-development.html
---

The core of ISO 9001 is the plan-do-check-act cycle: the engine of continuous improvement. Yet in many engineering organizations PDCA has an image problem. Agile teams dismiss it as too slow, too bureaucratic, too attached to annual quality reviews. Quality departments defend it as ritual. Both camps are missing the point: the PDCA cycle is not only compatible with agile methods — it is the logical foundation of the sprint cycle itself. The two are the same control loop at different time scales.

## The agile PDCA mapping

The correspondence is exact enough to be useful rather than merely rhetorical:

- Plan → sprint planning. The sprint planning event defines the scope, the definition of done and the acceptance criteria. That is the "plan" phase: objective, baseline and expected result, compressed into a time box.

- Do → daily execution. The development and testing work of the sprint is the "do" phase. The team executes the planned tasks against the accepted baseline.

- Check → review and retrospective. The sprint review checks the product against customer needs; the retrospective checks the process. Both are "check" activities — comparison of evidence against expectation.

- Act → backlog refinement. The insights from review and retrospective feed the product backlog for the next sprint. That is "act": standardize, adjust or discard, based on what was learned.

A team running scrum honestly is running PDCA. The mismatch is not the logic but the evidence: agile ceremonies often skip the formal "check" documentation that auditors need, while quality departments often run a "check" that never reaches the sprint backlog. Each side holds half the loop.

## The regulated-environment twist

In a regulated context — ASPICE, IEC 61508 for functional safety, ISO 13485 in MedTech, AS9100 in aerospace — the "check" phase must also include a formal compliance review. This is where the smart lean approach creates its value: by integrating compliance artifacts into the definition of done, the team ensures that audit evidence is generated as a natural byproduct of the sprint rather than as a separate post-processing activity.

Concretely: when a backlog item is declared done, the declaration includes the traceability links, the verification result and the configuration record — because the toolchain produced them during the work, not because someone assembled them afterward. The compliance review stops being a season and becomes a property of every increment.

## Breaking the cycle of bureaucracy

The real risk of PDCA in a regulated context is not the logic but its degenerate form: each cycle becomes a "write the document, review the document, approve the document" loop, and improvement is replaced by documentation churn. The smart lean approach avoids this in three ways:

- Automating evidence generation for traceability and configuration management, so the "check" inspects real state rather than assembled paperwork.

- Defining lightweight compliance gates that are triggered by actual technical work — a baseline declared, an interface frozen, a release authorized — not by calendar dates.

- Focusing on outcomes ("is the requirement verified?") rather than artifacts ("is the form signed?"). Artifacts matter only as evidence of outcomes.

The distinction matters because assessors increasingly ask for exactly this: evidence that the improvement loop closes, not evidence that meetings occurred. A PDCA cycle whose check phase cannot show a before-and-after comparison is theater with good attendance.

## Scaling the loop across the organization

One team closing its loop is a good start; an organization closing its loops is a quality system. The connection between team-level PDCA and organizational improvement is the aggregation layer: findings that recur across teams become system findings, routed to the process owners rather than back to the teams. This is where the agile mapping earns its keep at scale — because if every team runs the loop in the sprint cadence, the organization accumulates a stream of verified improvement evidence that no annual review program could produce, and the assessment question "show me how improvement actually happens here" is answered by demonstration rather than description.

## PDCA as the original inspect-and-adapt

PDCA is not a bureaucratic relic. It is the original inspect-and-adapt cycle — older than scrum, older than kanban, and structurally identical to both. Organizations that connect the two loops deliberately get something neither achieves alone: agile cadence with audit-grade evidence, and a quality system that actually learns at the pace of delivery instead of the pace of the annual review.

Applied through the lens of smart lean, organizations achieve genuine continuous improvement without sacrificing the rigor required by ISO 9001, ASPICE or sector-specific safety standards. The practical synthesis is small and demanding: make the definition of done carry the compliance evidence, trigger reviews by technical events, and let the retrospective's findings change the process — visibly, in the next cycle.

A concrete example makes the loop tangible. Consider a recurring defect class in one subsystem — not a bug to fix, but a process weakness that keeps producing bugs. The team declares a PDCA cycle in its sprint structure: plan — define the objective ("reduce escapes of this class to zero within two sprints") and the evidence to be collected (defect log entries, review findings, escape points); do — introduce the agreed process change, for instance a mandatory interface review before integration; check — compare escape counts and review findings against the baseline at the sprint boundary; act — if escapes fell, standardize the interface review into the definition of done and record the decision; if they did not, revise or revert, and record why. The entire cycle consumed existing ceremonies, produced its own audit trail, and left the process measurably better or explicitly reverted. Nothing was added that an assessor would not recognize as functioning improvement management.

The example also illustrates the scaling rule. Teams should not run more PDCA cycles than they can close. One well-closed cycle per quarter per team is a functioning improvement system; five opened cycles with no verification is an open findings list wearing an improvement costume. The organization-level metric that matters is not cycles started but cycles closed with evidence — and that metric, tracked honestly, is the difference between a learning organization and a busy one.

A concrete example makes the loop tangible. Consider a recurring defect class in one subsystem — not a bug to fix, but a process weakness that keeps producing bugs. The team declares a PDCA cycle in its sprint structure: plan — define the objective ("reduce escapes of this class to zero within two sprints") and the evidence to be collected (defect log entries, review findings, escape points); do — introduce the agreed process change, for instance a mandatory interface review before integration; check — compare escape counts and review findings against the baseline at the sprint boundary; act — if escapes fell, standardize the interface review into the definition of done and record the decision; if they did not, revise or revert, and record why. The entire cycle consumed existing ceremonies, produced its own audit trail, and left the process measurably better or explicitly reverted. Nothing was added that an assessor would not recognize as functioning improvement management. The example also illustrates why the loop belongs to the team rather than to a quality function: the people who see the escapes are the people who can design the intervention, and the sprint cadence gives them the verification window that an annual quality plan never could.

The example also illustrates the scaling rule. Teams should not run more PDCA cycles than they can close. One well-closed cycle per quarter per team is a functioning improvement system; five opened cycles with no verification is an open findings list wearing an improvement costume. The organization-level metric that matters is not cycles started but cycles closed with evidence — and that metric, tracked honestly, is the difference between a learning organization and a busy one. Where teams chronically fail to close cycles, the finding is usually structural rather than motivational: improvement work that competes with delivery pressure for the same hours will lose, so the closed-loop discipline needs protected capacity, just like any other engineering activity. The PDCA cycle is a control loop, and like every control loop it needs energy input; pretending it runs on enthusiasm alone is how organizations turn a working method into a disappointed slogan.

The last connection in this article is to the assessment frameworks themselves. ASPICE evaluates process capability in levels; ISO 29110 defines profiles for small entities; ISO 9001 demands demonstrable improvement. All three, at bottom, ask whether the organization's improvement loop closes. A PDCA-connected sprint cadence answers with evidence at whatever sampling depth the assessor chooses: one team's closed cycles show the mechanism; the aggregate across teams shows the system. That is why this synthesis is not an accommodation of agile to compliance but an upgrade of compliance to the agile tempo — the quality system stops being a yearly snapshot and becomes a motion picture, sampled at whatever frame rate the assessment requires.

The last connection in this article is to the assessment frameworks themselves. ASPICE evaluates process capability in levels; ISO 29110 defines profiles for small entities; ISO 9001 demands demonstrable improvement. All three, at bottom, ask whether the organization's improvement loop closes. A PDCA-connected sprint cadence answers with evidence at whatever sampling depth the assessor chooses: one team's closed cycles show the mechanism; the aggregate across teams shows the system. That is why this synthesis is not an accommodation of agile to compliance but an upgrade of compliance to the agile tempo — the quality system stops being a yearly snapshot and becomes a motion picture, sampled at whatever frame rate the assessment requires. The organizations that reach this state report the same quiet effect from every direction: audits get shorter, because the evidence is always current, and improvement gets faster, because the loop never has to be reassembled between cycles.

**Practical takeaway**Run one time-boxed PDCA cycle on a recurring process problem using the sprint itself as the loop, and record before starting what evidence will justify keeping or reversing the change.
