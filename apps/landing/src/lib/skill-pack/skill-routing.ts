import type { SkillPackName } from './skill-pack'

/** Routing hints are advisory. Clients interpret user intent; no server-side model or keyword gate. */
export type SkillRoutingHint = {
  useWhen: readonly string[]
  avoidWhen: string
  relatedSkills: readonly SkillPackName[]
  starter: 'entry' | 'primary'
}

export const SKILL_ROUTING: Record<SkillPackName, SkillRoutingHint> = {
  impact: {
    useWhen: [
      'Assess the downstream impact or blast radius of a code change. What could this break outside the diff?',
      'Kiểm tra phạm vi ảnh hưởng, thay đổi này có thể làm hỏng gì?',
    ],
    avoidWhen:
      'Use code-review for Standards, Spec and Simplify review, and qa for functional acceptance. Impact is read-only by default.',
    relatedSkills: ['code-review', 'dev', 'qa', 'how', 'why', 'copyedit'],
    starter: 'entry',
  },
  how: {
    useWhen: [
      'Explain how existing code works, its architecture, runtime flow or ownership',
      'Code này chạy thế nào, luồng đi qua đâu, module nào phụ trách?',
    ],
    avoidWhen:
      'Use why for historical choices, dev for diagnosing unexpected behavior, arch for new seams and docs for standalone guides.',
    relatedSkills: ['why', 'teach', 'arch', 'docs'],
    starter: 'entry',
  },
  why: {
    useWhen: [
      'Explain why an existing decision or change was made using the historical record',
      'Vì sao chọn cách này, vì sao đổi đoạn code này?',
    ],
    avoidWhen:
      'Use how for current behavior, dev to diagnose a reported defect, review to critique a proposal and docs for a standalone guide.',
    relatedSkills: ['how', 'teach', 'docs', 'review'],
    starter: 'entry',
  },
  teach: {
    useWhen: [
      'Teach me this subsystem step by step, at my pace, or help me understand both how it works and why it was built this way',
      'Dạy mình từng bước, giải thích để mình nắm cả cách chạy và lý do',
    ],
    avoidWhen: 'Use how or why for a focused question, and docs for a standalone guide.',
    relatedSkills: ['how', 'why', 'copyedit', 'docs'],
    starter: 'entry',
  },
  copyedit: {
    useWhen: [
      'Make this draft sound polished or natural, expand the wording for clarity, unslop the landing page copy',
      'Chỉnh câu chữ cho chỉn chu, viết đầy đủ hơn cho rõ ý, sửa văn cho tự nhiên hoặc bớt giống AI',
    ],
    avoidWhen:
      'Use polish for visual changes, comms for a new message and docs for authoring a guide or updating its technical content. If page copy versus visuals is unclear, ask which to edit.',
    relatedSkills: ['docs', 'comms', 'teach'],
    starter: 'entry',
  },
  'align-loop': {
    useWhen: ["Stress-test a plan one decision at a time; resolve decision branches","Grill, làm rõ từng quyết định"],
    avoidWhen: "Do not run full alignment or write glossary/ADR unless needed; use domain-modeling for active model changes.",
    relatedSkills: ["align","domain-modeling","reqs"],
    starter: 'entry',
  },
  'domain-modeling': {
    useWhen: ["Sharpen domain terms, update CONTEXT.md, record justified ADRs","Thống nhất thuật ngữ nghiệp vụ, ghi ADR"],
    avoidWhen: "Merely reading vocabulary is not this skill. Do not initiate a full requirements or alignment interview.",
    relatedSkills: ["align-loop","align","arch","reqs"],
    starter: 'entry',
  },
  'arch-refactor': {
    useWhen: ["Scan architecture for shallow modules, compare deepening candidates and prepare report","/arch-refactor, rà soát kiến trúc, đề xuất refactor"],
    avoidWhen: "Use arch for interface vocabulary/design, code-review for a diff, dev for authorized implementation. Assessment is not implementation.",
    relatedSkills: ["arch","align-loop","domain-modeling","dev","code-review"],
    starter: 'entry',
  },
  'collab': {
    useWhen: ["New page or CRUD without spec packet; prepare coordinated lean PRD, ADR if needed and UI spec","/collab, tạo trang mới chưa có đặc tả"],
    avoidWhen: "Use dev for approved implementation or bug fixes, reqs for a standalone PRD, design for a standalone UI spec. Respect explicit skill selection.",
    relatedSkills: ["reqs","domain-modeling","arch","design","dev"],
    starter: 'entry',
  },
  'e2e': {
    useWhen: ["/e2e, Playwright flake, browser harness, CI test sharding, journey automation","Ổn định E2E, viết automation, chia test CI"],
    avoidWhen: "Use qa for functional coverage, UAT and QA evidence; dev for seam TDD; devops for deployment/build/install incidents.",
    relatedSkills: ["qa","dev","devops","build-feature-map","code-review"],
    starter: 'entry',
  },
  'code-review': {
    useWhen: ['Review source code, a commit, PR or diff for Standards, Spec and Simplify', 'Review PR, rà soát mã nguồn, kiểm tra diff trước merge', 'Review and fix until ready, tự review và sửa đến khi đạt gate'],
    avoidWhen: 'Review of requirements, proposals, business documents or plans belongs to review. Use impact for breakage outside the diff. Do not implement fixes or merge unless separately authorized.',
    relatedSkills: ['dev', 'arch', 'reqs', 'qa', 'impact'],
    starter: 'entry',
  },
  'align': {
    useWhen: ["Explicit /align or combined plan alignment with domain vocabulary","Chốt hướng, align kế hoạch và thuật ngữ"],
    avoidWhen: "Use align-loop for questioning alone, domain-modeling for glossary/ADR changes alone, reqs for requirement artifacts. Do not repeat approved decisions.",
    relatedSkills: ["align-loop","domain-modeling","reqs","design"],
    starter: 'entry',
  },
  'arch': {
    useWhen: ["Design module interfaces, seams, depth, locality or testability","Thiết kế module, seam, interface"],
    avoidWhen: "Use arch-refactor for architecture scanning and candidate reports, code-review for diff review and how to explain existing architecture.",
    relatedSkills: ["arch-refactor","domain-modeling","dev","how"],
    starter: 'entry',
  },
  'dev': {
    useWhen: ['Implement approved specs or debug and fix a product bug', 'Triển khai theo spec, sửa lỗi chức năng'],
    avoidWhen:
      'Use polish for visual-only refinement of existing UI, collab for new features lacking a spec packet, e2e for harness work and devops for standalone infrastructure incidents. Honor an explicit dev assignment.',
    relatedSkills: ['collab', 'arch', 'qa', 'e2e', 'code-review', 'devops', 'polish'],
    starter: 'entry',
  },
  'craft': {
    useWhen: ['/craft, write or audit SKILL.md', 'Viết skill, rà soát skill'],
    avoidWhen: 'Explicit selection; not general project setup.',
    relatedSkills: ['setup', 'review'],
    starter: 'entry',
  },
  'build-feature-map': {
    useWhen: ['/build-feature-map, build or update feature map', 'Dựng bản đồ vùng, cập nhật feature map'],
    avoidWhen: 'Explicit selection; not UI design or QA approval.',
    relatedSkills: ['setup', 'e2e', 'collab', 'qa', 'design', 'dev'],
    starter: 'entry',
  },
  'devops': {
    useWhen: ['Investigate deployment or CI failure, diagnose infrastructure', 'Sửa deploy, lỗi build, fix CI'],
    avoidWhen: 'Use e2e for flaky or slow browser test jobs, harness configuration and test sharding; use dev for feature implementation and release for readiness.',
    relatedSkills: ['release', 'code-review', 'e2e'],
    starter: 'entry',
  },
  'setup': {
    useWhen: ['/setup, configure project tools and execution profile', 'Cấu hình repo, nguồn dữ liệu và công cụ'],
    avoidWhen: 'Explicit invocation; do not run setup just to read existing project context.',
    relatedSkills: ['align', 'track'],
    starter: 'entry',
  },
  reqs: {
    useWhen: [
      'Define requirements, BRD, enterprise or lean PRD, or publish an aligned PRD when authorized',
      'Làm rõ yêu cầu, viết đặc tả nghiệp vụ',
      "Chốt phạm vi, nghiệp vụ, quyền và điều kiện nghiệm thu; dac ta yeu cau",
    ],
    avoidWhen: 'A known defect or standalone implementation ticket; do not rewrite approved requirements. Không viết lại yêu cầu đã duyệt hoặc thay cho ticket triển khai riêng.',
    relatedSkills: ['research', 'review', 'plan', 'task', 'qa'],
    starter: 'entry',
  },
  design: {
    useWhen: ['Specify UI flows, screens, states or audit a design', 'Thiết kế giao diện, rà soát UI',
      "Lên luồng màn hình, trạng thái giao diện; thiet ke UI",
    ],
    avoidWhen: 'Use polish for direct visual refinement of existing screens; design produces a spec or audit, not code or image assets.',
    relatedSkills: ['reqs', 'review', 'qa'],
    starter: 'entry',
  },
  polish: {
    useWhen: [
      'Implement scoped visual refinement of existing UI, or audit/propose only when requested, without a new feature spec',
      'Chỉnh giao diện hiện có cho đẹp hơn, bớt AI, tinh chỉnh UI, visual unslop',
      'Giao diện nhìn chưa đẹp, chỉnh spacing/layout/hierarchy, lam dep UI, chinh giao dien',
      'Establish or update scoped visual preferences, aesthetic references and art direction for a product',
      'Xây dựng hoặc cập nhật visual preferences, gu thiết kế và reference cho sản phẩm',
    ],
    avoidWhen:
      'Use copyedit for wording alone, design for new screen specs or general UI audits, dev for functional bugs and review for non-UI artifact critique. If page copy versus visuals is unclear, ask which to edit.',
    relatedSkills: ['design', 'dev', 'code-review', 'qa', 'copyedit'],
    starter: 'primary',
  },
  research: {
    useWhen: [
      'Investigate current evidence, compare technologies or competitors',
      'Nghiên cứu, so sánh giải pháp, kiểm chứng nguồn',
      "Tìm hiểu thị trường, xem nguồn mới, đối chiếu công nghệ; tim hieu",
    ],
    avoidWhen: 'A short factual answer needs no structured research; business decisions belong to business. Không cần cho câu hỏi đơn giản hoặc chỉ quyết định giá.',
    relatedSkills: ['business', 'reqs', 'review'],
    starter: 'primary',
  },
  business: {
    useWhen: [
      'Evaluate pricing, economics, feasibility or strategic options',
      'Tính giá, biên lợi nhuận, phân tích phương án',
      "Tính giá gói, chi phí, lợi nhuận; tinh gia goi nay",
    ],
    avoidWhen: 'Specify confirmed product behavior with reqs; use research for evidence gathering alone. Không dùng để estimate công dev hoặc chỉ thu thập nguồn.',
    relatedSkills: ['research', 'review', 'reqs', 'plan'],
    starter: 'primary',
  },
  docs: {
    useWhen: [
      'Draft standalone documentation, SOP, meeting notes or handover',
      'Viết tài liệu, biên bản, bàn giao',
      "Soạn hướng dẫn, biên bản, tài liệu bàn giao; viet tai lieu",
    ],
    avoidWhen:
      'Use copyedit for wording-only edits to existing text, comms for short replies, reqs for requirements, and how, why or teach for conversational code explanations.',
    relatedSkills: ['research', 'reqs', 'review', 'comms', 'how', 'why', 'teach', 'copyedit'],
    starter: 'entry',
  },
  task: {
    useWhen: [
      'Draft or create work items, including vertical slicing of approved PRDs',
      'Viết task, chia công việc, tạo ticket mới',
      "Soạn đầu việc có tiêu chí hoàn thành, tạo task mới; tao task",
    ],
    avoidWhen: 'Use bug for defects and track for updates to existing issues. Không dùng để đổi trạng thái ticket cũ hay báo lỗi.',
    relatedSkills: ['reqs', 'plan', 'qa', 'track'],
    starter: 'primary',
  },
  bug: {
    useWhen: [
      'Report an observed defect with expected and actual behavior',
      'Log bug, báo lỗi, ghi nhận regression',
      "Ghi nhận lỗi thực tế, hiện trạng và kết quả mong đợi; bao loi",
    ],
    avoidWhen: 'Use task for enhancements. A reported symptom is sufficient for a draft; never invent reproduction. Không dùng cho cải tiến; có thể draft lỗi được báo dù chưa có log.',
    relatedSkills: ['qa', 'track', 'task'],
    starter: 'primary',
  },
  track: {
    useWhen: [
      'Inspect, update or triage issues and external PRs using configured roles',
      'Check ticket, assign hàng loạt, cập nhật deadline, thống kê backlog',
      "Check giúp a ticket quá hạn, đổi assignee; check ticket qua han",
    ],
    avoidWhen: 'Use task or bug to create new work; use comms for reply text alone. Checking existing records or posting an authorized comment requires tracker access. Không tự tạo ticket mới.',
    relatedSkills: ['task', 'bug', 'comms', 'plan'],
    starter: 'primary',
  },
  plan: {
    useWhen: [
      'Estimate effort, capacity, dependencies and milestones',
      'Estimate man-days, chia phase, lập tiến độ',
      "Chia phase cho 2 dev, ước lượng ngày công; uoc luong effort",
    ],
    avoidWhen: 'Use business for commercial pricing; use reqs only to define undecided behavior, not for an estimate with explicit assumptions. Không dùng để định giá bán; không tự chốt nghiệp vụ.',
    relatedSkills: ['reqs', 'task', 'review', 'release'],
    starter: 'primary',
  },
  'qa': {
    useWhen: ["Derive functional test cases, verify acceptance, UAT and QA evidence","Viết test case, kiểm thử chức năng, xác nhận môi trường"],
    avoidWhen: "Use e2e for browser automation code, flake, CI harness and sharding; not release approval.",
    relatedSkills: ["reqs","bug","e2e","release"],
    starter: 'primary',
  },
  comms: {
    useWhen: [
      'Draft a concise client reply, ticket comment or stakeholder update',
      'Trả lời khách hàng, viết comment, phản hồi song ngữ',
      "Soạn cmt trả lời KH, viết mail; soan cmt tra loi KH",
    ],
    avoidWhen:
      'Use copyedit for wording-only edits to an existing draft, docs for standalone documents and track for ticket metadata changes.',
    relatedSkills: ['track', 'business', 'docs', 'copyedit'],
    starter: 'primary',
  },
  review: {
    useWhen: [
      'Challenge assumptions, requirements, decisions or plans',
      'Review tài liệu, tìm mâu thuẫn, phản biện proposal',
      "Proposal này có gì chưa ổn, rà giả định; ra soat proposal",
    ],
    avoidWhen: 'Source-code changes, PRs and diffs belong to code-review; test execution belongs to qa or dev.',
    relatedSkills: ['reqs', 'business', 'research', 'plan', 'qa'],
    starter: 'primary',
  },
  release: {
    useWhen: [
      'Assess go-live readiness, release notes, rollout or rollback',
      'Checklist release, kiểm tra go-live, kế hoạch rollback',
      "Check readiness theo release gate, rollback; kiem tra go live",
    ],
    avoidWhen:
      'Infrastructure troubleshooting alone is not release management; readiness does not authorize deployment. Không dùng để sửa lỗi build đơn thuần; đánh giá không cấp quyền deploy.',
    relatedSkills: ['qa', 'track', 'plan', 'comms'],
    starter: 'primary',
  },
}
