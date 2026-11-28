# AI Kit product positioning

> **Canonical positioning:** AI Kit is a Polyms-curated **AI Augmentation Layer** for existing LLMs
> and AI tools.
> It extends their capabilities with reusable skills, structured methodologies, domain knowledge,
> templates, context contracts, and composable workflow guidance. The product direction also includes
> guidance for effective use of the executing host AI's own available memory and context.

## Who AI Kit serves

AI Kit helps **end users** accomplish specialized work in the AI tools they already use: research,
business decisions, requirements, planning, documents, QA, and related workflows. It also helps
developers and teams apply consistent practices in coding assistants. Builders can consume the same
skill methodology in their own authorized AI/MCP integrations.

The product is an augmentation layer, **not** a separate AI assistant or platform. A user should
not need to know MCP, skill pack names, or workflow internals to benefit from a compatible client.

**AI Kit does not upgrade the host model's intrinsic reasoning, knowledge or intelligence.**
Its value is providing structured methods, appropriate workflows, reusable templates,
context contracts, evidence boundaries, and verifiable handoff/checking practices.
The host model still determines how well it understands and carries out the work;
skills may influence **process consistency and artifact structure**, not the
model's underlying capability. Evaluation must distinguish those effects.

## Product strategy: curated core, consumer inheritance

AI Kit is a focused, Polyms-maintained methodology library, not a community skill platform.
Organize the core around real, recurring user workflows rather than a taxonomy of expertise.
The goal is less friction in everyday work, not a larger or smaller skill count.

- **Continuous improvement:** actively research and evaluate external methods and feedback to
  improve the core. Polyms curates, adapts and verifies accepted changes; research does not imply
  importing or hosting third-party skills.
- **Workflow first:** define skill boundaries by user intent, practical workflow, deliverables and
  handoffs. Extend an existing skill when it serves the same workflow well. Add or separate a skill
  when a distinct, recurring workflow benefits from focused invocation, context or quality gates.
  Avoid unnecessary duplication or forced consolidation solely to change the catalog size.
- **Domain separation:** provide reusable workflows, templates, quality gates and general expertise
  sufficient to apply the methodology independently of a particular product. Deep product-specific
  expertise, APIs, implementation conventions and domain rules belong to the relevant product or
  consumer. Use those sources when the task requires them; do not make an optional integration
  a prerequisite for the general workflow.
- **Capability expansion:** expand useful workflows and general Knowledge as real needs justify.
  Bound system responsibilities, not the number of capabilities; preserve host and consumer ownership.

Polyms owns the official catalog, quality criteria, review, verification and release decisions.
Apply the existing [quality strategy](quality-strategy.md): review methodology and overlap,
verify relevant contracts, references and regressions, and record actual evidence and limitations.
Delivery checks alone do not establish host behavior or model-quality improvement.

There are two complementary consumption models:

- **Direct use:** users apply selected AI Kit skills in compatible chat and development tools.
  Direct use does not mean AI Kit is a standalone assistant or execution runtime.
- **Consumer inheritance:** products such as Astra reuse versioned core methodology and compose
  trusted local domain instructions, templates and context requirements with it. Inheritance is
  semantic and additive, not a new class hierarchy, runtime or permission model.

Consumers own their extensions, private context and integration behavior. The host owns skill
selection and execution. Independent third-party skills can coexist in the host without registration,
import or hosting by AI Kit. Neither a consumer extension nor an independent skill is an official
Polyms-verified AI Kit skill. Preserve existing contracts, invocation and quality gates when claiming
to apply AI Kit methodology; local adaptations remain the responsibility of their owner.

Community feedback, defects, ideas and sanitized Knowledge proposals enter through the existing
[GitHub Issues feedback flow](../feedback.md). Polyms reviews, validates and refines accepted
contributions before any official release or Knowledge publication. No community publisher catalog,
self-service skill publishing or automatic promotion is planned. The MIT license and users' ability
to inspect, fork and adapt the repository remain unchanged; a fork is not an official release.

## Ownership boundaries

| AI Kit provides | The host AI/client owns |
| --- | --- |
| Skills, playbooks, templates, standards | Reasoning and model inference |
| Knowledge retrieval and reference content | Conversation and session context |
| Shipped Memory Protocol (methodology only) | Use of the agent's own available native memory; retention stays under host settings |
| Context requirements and artifact contracts | Interpreting intent and selecting when to use a skill |
| Optional composition recipes and handoff guidance | Orchestrating steps and making tool calls |
| Versioned content and delivery through MCP, SDK, plugins, or local skills | Authenticated access to project data and external services |
| Evaluation cases, rubrics and compatibility guidance | Execution, permissions, confirmations and actual result verification |

AI Kit may host content delivery endpoints and an authenticated Knowledge CMS. Those services
serve and maintain instructions/reference material; they **do not run an LLM to perform user work**.
Local, opt-in evaluation tooling may call an explicitly configured model endpoint to measure skill
effectiveness. That is testing infrastructure, not product-side inference.

## Architectural non-goals

- No server-side LLM inference, hosted chat assistant, or replacement model runtime.
- No autonomous agent runtime, server-side orchestration engine, or model-based skill router.
- No AI Kit-owned user, agent, project or business memory store, memory API, provider engine,
  synchronization service, or hosted reflection runtime.
- No mandatory memory backend, schema, storage technology or transfer of private context to AI Kit.
- No execution proxy that assumes control of the host AI's external integrations.
- No mandatory workflow chain: the host selects the smallest useful skill set for the user's goal.
- No marketplace, third-party skill registry, external skill aggregator or community publishing platform.
- No proprietary extension engine or mandatory extension metadata; use existing contracts and host
  capabilities.

Metadata-driven discovery, static retrieval, caching, versioning and deterministic validation **are**
within AI Kit's scope because they make augmentation dependable without duplicating host AI features.

## Core augmentation capabilities

| Capability | Purpose | Ownership |
| --- | --- | --- |
| Skills | Consistent, composable methods for specialized work | AI Kit owns reusable methodology |
| Knowledge | Curated, reusable technical expertise | AI Kit maintains its existing Knowledge catalog |
| Context and composition | Use the right facts and artifacts for each selected skill | AI Kit supplies guidance; host resolves context and executes |
| Memory guidance (0.3.3) | Apply relevant past experience, decisions and preferences | AI Kit defines usage guidance; host owns its own native memory |
| Reflection (host-executed guidance) | Identify useful lessons from observed outcomes and feedback | Host reasons and proposes; authorized owners decide what to retain |

These capabilities are complementary, not a cognitive architecture or an agent execution pipeline.
Skills describe how to work; Knowledge supplies reviewed general guidance; Memory makes previous
experience useful. Live business systems and current repository artifacts remain authoritative for
their own current facts. Context connects these sources to a skill without becoming another store.

## Memory ownership decision

AI Kit does not own memory. In live skill guidance, Memory means the executing host agent's own
already available remembered context and native memory. Recall means consider what is already
known; capture means optional reflection on a useful lesson for that agent's future work. Native
retention follows the host's existing settings and consent. No memory tool or provider is required.

Do not discover, connect to, or call external memory systems because of a memory hint. Business
records, project data and externally stored history are separate authoritative evidence sources;
retrieve them only for an actual task need or explicit user-directed operation. Revalidate mutable
claims; no recalled fact grants approval, access or execution authority. If the host has no relevant
memory, continue normally. No automatic persistence, export, cross-provider sharing or publication
to Knowledge.

See [augmentation roadmap](augmentation-roadmap.md) for staged delivery direction. PR #14 shipped
provider-neutral Memory Protocol guidance in skill release 0.3.3. Delivery verification does not
prove model-quality improvement or native-client execution.

## Distribution is not execution

MCP, the TypeScript SDK, native/local skill installation and client plugins are delivery or integration
methods for the **same version-controlled methodology**. Each client can have different discovery,
invocation, context, memory and tool capabilities. Remote MCP/SDK skills and locally installed
engineering skills share methodology, not a runtime; local invocation and verification gates stay
intact. Business MCP integrations may add trusted domain rules and private context through their
own tools, without sending business data to AI Kit. Client support must be tested, never inferred from model
names or implied by a shared protocol alone.

Instructions do not grant permission to publish, send, commit, deploy or change external data.
The host client uses its own authorized tools, follows the user's scope, and verifies receipts.
If a tool or data source is unavailable, a skill may produce a bounded draft instead of claiming an
action occurred.

## Strategy documents

- [Architecture principles](architecture-principles.md): context, composition, local/remote skills,
  consumer inheritance, integrations and ownership.
- [Memory strategy](memory-strategy.md): research rationale and shipped provider-neutral guidance.
- [Knowledge strategy](knowledge-strategy.md): catalog evolution and reviewed improvement.
- [Quality strategy](quality-strategy.md): evaluation, governance and bounded observability.
- [Augmentation roadmap](augmentation-roadmap.md): completed foundation and planned priorities.

The strategy documents describe direction, not implementation authorization. Where early proposals
conflict with the agreed ownership boundary, this positioning takes precedence.

## Product language

**Use:** "AI Augmentation Layer", "Polyms-curated", "consumer inheritance",
"extend the AI tools you already use",
"reusable skills and methodology", "host AI", "skill delivery", "AI Chat Tools" and
"AI Development Tools".

**Avoid as product positioning:** "AI platform", "AI agent runtime", "new AI chatbot",
"AI orchestration service", "server-side intelligent router" or "AI Kit executes your workflow".
"Pipeline" may describe a **host-executed sequence** of skills, not a server-side AI Kit service.
"Agent" is valid for optional role files used by coding clients; it is not an AI Kit-hosted agent.

## Review gate for future work

Before proposing a feature, documentation change or landing-page claim, ask:

1. Does this **augment an existing host AI** or recreate its reasoning, memory or execution?
2. Is the result useful to an end user without requiring knowledge of the internal skill catalog?
3. Is it independent of a specific LLM vendor, with client-specific adaptations only where needed?
4. Does it preserve the boundary between public methodology, Knowledge and private user context?
5. Does memory remain with its existing owner, and can skills work without access to memory?
6. Are performance, quality and cross-client compatibility claims backed by actual tests?
7. What real user workflow or demonstrated consumer need does this improve, and what gap does it fill?
8. Would extending an existing skill or defining a distinct workflow reduce friction, overlap and
   unnecessary context more effectively?
9. Does the change keep general methodology in AI Kit, product-specific expertise with its owner,
   and reasoning and execution in the host, without taking on platform responsibilities?

Keep this document, the README, the landing introduction and agent-facing instructions consistent.
