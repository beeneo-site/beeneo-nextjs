---
title: "Secure by Architecture: Embedding ISO 21434 Thinking into Development"
slug: secure-by-architecture-embedding-iso-21434-thinking-into-development
url: https://beeneo.biz/blog/secure-by-architecture-embedding-iso-21434-thinking-into-development.html
---

Series: beeNEO Smart Lean — neutral thought leadership

  Cybersecurity is not a verification activity added at the end of development. It is an architectural concern that shapes system boundaries, interfaces, data flows, update mechanisms, and supplier responsibilities from the first design decision onward.

ISO/SAE 21434 provides a structured framework for this approach. The standard formally applies to road-vehicle cybersecurity engineering, but its principles transfer to many connected and safety-relevant systems. Aerospace platforms, defense systems, industrial control environments, medical devices, and energy infrastructure face the same fundamental challenge: security must be designed into the system before implementation choices become difficult and expensive to change.

## Security starts with architecture

An architecture defines more than components and their functions. It also defines where trust exists, where trust ends, and how information crosses between different levels of authority.

Several architectural decisions directly influence cybersecurity:

- Which components are trusted?

- Which interfaces accept external input?

- Which data flows cross a trust boundary?

- Which functions can initiate updates?

- Which credentials or keys are shared?

- Which services depend on external suppliers?

- Which assets require confidentiality, integrity, availability, or authenticity?

These questions cannot be answered effectively after the design has been fixed. A system with broad internal trust, unrestricted interfaces, or a shared update mechanism may be difficult to secure without changing its structure.

Security properties are therefore architectural properties. Authentication, access control, encryption, secure boot, monitoring, isolation, and recovery mechanisms are not isolated features. Their effectiveness depends on where they are placed and how the system is divided.

A strong architecture reduces the number of possible attack paths before technical controls are implemented. A weak architecture can require layers of compensating controls that increase complexity without eliminating the underlying exposure.

## Trust boundaries define responsibility

A trust boundary separates components, networks, users, suppliers, or operational environments with different levels of trust. Every boundary creates a control question.

For example, a medical device may receive configuration data from a clinical network. An industrial controller may communicate with a remote maintenance service. An energy management system may exchange information with a third-party platform. An aerospace subsystem may rely on data from a supplier-provided module.

Each connection introduces assumptions about identity, authorization, data integrity, availability, and failure behavior.

Trust boundaries should be visible in the system architecture. They should identify:

- The source and destination of data

- The security properties required at the boundary

- The authentication and authorization model

- The expected failure behavior

- The responsible engineering or supplier organization

- The evidence required to verify the control

Without this structure, security requirements often remain too general. Statements such as "protect communication" or "prevent unauthorized access" do not define an implementable design. They must be translated into requirements assigned to concrete interfaces, components, and operational processes.

## Attack surface is an architectural metric

The attack surface includes all points through which an attacker could interact with or influence a system. This includes network interfaces, diagnostic channels, maintenance ports, wireless connections, removable media, user interfaces, service APIs, update paths, and supplier software.

Reducing the attack surface is primarily an architectural decision.

A development team can reduce exposure by:

- Removing unnecessary interfaces

- Separating critical and non-critical functions

- Limiting network reachability

- Applying least-privilege communication

- Isolating externally accessible services

- Restricting diagnostic functions to controlled states

- Defining explicit data validation points

- Separating update authorization from update delivery

These decisions are most effective early in development. Once interfaces have been published, components have been integrated, and operational processes have been established, removing them becomes disruptive.

Attack-surface analysis should therefore be part of architecture reviews rather than a late penetration-testing exercise. Testing remains essential, but testing cannot compensate for an unnecessarily exposed system structure.

## Update channels are part of the threat model

Connected systems must evolve. Vulnerabilities are discovered, configurations change, and components require maintenance. The update channel is consequently one of the most critical architectural elements.

A secure update design must address:

- Who is authorized to issue an update

- How update packages are authenticated

- How package integrity is protected

- How version and rollback rules are controlled

- How updates are delivered to the target

- What happens when an update fails

- How update events are recorded

- How obsolete credentials are revoked

An update mechanism that is secure during development may become vulnerable during operation if key management, supplier access, or maintenance procedures are not defined.

The same principle applies across industries. A remote firmware update for an industrial controller, a software update for a connected medical device, and a maintenance update for an energy system all require architectural decisions about identity, authorization, continuity of operation, and recovery.

## Supplier dependencies require system-level thinking

Security responsibility does not stop at the organizational boundary. Modern systems depend on suppliers for hardware, embedded software, libraries, communication modules, cloud services, and operational support.

A supplier component may introduce:

- An undocumented interface

- A privileged service

- A dependency on an external update mechanism

- A vulnerability management gap

- An unclear responsibility for incident response

- A mismatch between supplier assumptions and system-level requirements

Supplier dependencies must therefore be represented in the architecture and in the cybersecurity risk analysis. Contracts and questionnaires are not sufficient on their own. The system design must show how supplier components interact with assets, trust boundaries, and critical functions.

Clear allocation is essential. A supplier may be responsible for implementing a component-level control, while the system integrator remains responsible for validating the control in the final system context. Both responsibilities require traceable evidence.

## TARA connects risk to design

Threat Analysis and Risk Assessment, or TARA, provides the connection between cybersecurity risk and engineering decisions.

A useful TARA does more than list possible threats. It connects:

- Assets and their required security properties

- Threat scenarios and possible attack paths

- Impact and attack feasibility

- Risk treatment decisions

- Cybersecurity goals

- Technical and organizational requirements

- Architecture elements and controls

- Verification and validation evidence

The architecture is a key input. Without a defined system boundary, interface model, and component structure, attack-path analysis remains incomplete.

A typical traceability chain may look like this:

> Asset - Threat scenario - Risk assessment - Risk treatment - Cybersecurity goal - Requirement - Architecture element - Control - Verification evidence

This chain creates a practical basis for design reviews and audits. It also exposes gaps early. If a high-risk threat has no allocated requirement, the system is not ready for implementation. If a requirement has no architecture owner, responsibility is unclear. If a control has no verification method, its effectiveness cannot be demonstrated.

## Why late retrofitting is expensive

Security controls added after design freeze often create secondary engineering problems.

A late encryption requirement may require new processing capacity, memory, key storage, or communication protocols. A new isolation requirement may require changes to hardware partitions, operating environments, or timing assumptions. A revised update concept may affect production processes, service tools, supplier contracts, and field operations.

Late changes also create documentation debt. Existing requirements, design records, test cases, safety analyses, and supplier agreements may no longer describe the actual system. The result is rework across several lifecycle activities rather than a single corrective implementation.

The direct cost is only part of the impact. Retrofitting can delay integration, increase configuration complexity, create new failure modes, and weaken confidence in the evidence. In regulated environments, it may also trigger additional reviews or approval activities.

Early architectural decisions are not automatically expensive. They become expensive when they are postponed until the available design options have narrowed.

## Evidence must remain traceable

Security evidence should develop with the system. It should not be assembled retrospectively for an assessment.

Relevant evidence may include:

- System and item definitions

- Architecture diagrams

- Trust-boundary descriptions

- Asset inventories

- TARA records

- Cybersecurity goals

- Allocated requirements

- Design decisions

- Supplier analyses

- Interface specifications

- Test cases and results

- Vulnerability and incident records

- Residual-risk decisions

- Update and decommissioning records

Traceability should work in both directions. A risk should lead to a treatment and a verifiable control. A test should lead back to the requirement and the risk it addresses.

Change management is equally important. A modified interface, supplier component, communication protocol, or update mechanism may invalidate part of the original TARA. Lifecycle security requires reassessment when the architecture, threat environment, or operating context changes.

This is particularly important for systems that remain in service for many years. Cybersecurity does not end at release. It continues through production, deployment, maintenance, monitoring, incident response, updates, and decommissioning.

## A transferable engineering discipline

ISO/SAE 21434 is formally a road-vehicle cybersecurity standard. Its engineering logic is broader than that application domain.

The principles apply wherever connected systems combine valuable assets, complex dependencies, external interfaces, and safety or mission consequences. Aerospace and defense systems require controlled trust relationships and secure maintenance paths. Industrial control systems require separation between operational technology and external networks. MedTech products require protection of device functions, data, and update processes. Energy systems require resilience across distributed assets and supplier ecosystems.

The transferable principle is simple: cybersecurity should be treated as a property of the system architecture and lifecycle, not as a final inspection step.

  **Practical takeaway**Before approving a system architecture, document every trust boundary, external interface, update channel, and supplier dependency. Link each one to a TARA result, a cybersecurity requirement, an accountable owner, and planned verification evidence.A secure-by-architecture approach does not eliminate all risk. It makes risk visible early, assigns responsibility clearly, and preserves the reasoning behind security decisions throughout development and operation.
