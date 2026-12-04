import type { Locale } from '../paraglide/runtime'
import { workSkillOverlays } from './work-skills'

/** Plain string when EN/VI copy is identical (identifiers, arrow chains); otherwise per-locale prose. */
export type LocalizedString = string | Record<Locale, string>

export type SkillInvocation = 'user' | 'model'
export type SkillDomain =
  | 'repo-config'
  | 'alignment'
  | 'requirements'
  | 'triage'
  | 'design'
  | 'implementation'
  | 'review'
  | 'authoring'
  | 'architecture'
  | 'devops'
  | 'docs'
  | 'e2e'
  | 'work'

export type AgentPanel = {
  role: LocalizedString
  owns: string | string[]
  invokeHint: LocalizedString
}

export type SkillPipeline =
  | LocalizedString
  | {
      upstream?: LocalizedString | LocalizedString[]
      downstream?: LocalizedString | LocalizedString[]
    }

export type SkillOverlay = {
  name: string
  invoke: string
  slug: string
  description: LocalizedString
  invocation: SkillInvocation
  domain: SkillDomain
  githubPath: string
  summary?: LocalizedString
  whenToUse?: LocalizedString
  pipeline?: SkillPipeline
  boundaries?: LocalizedString
  /** What must be true before invoking — bullets. */
  prerequisites?: LocalizedString[]
  /** Numbered end-user steps (3–7). */
  howTo?: LocalizedString[]
  /** Observable outcome when the skill run is complete. */
  doneWhen?: LocalizedString
  /** Common mistakes / pairwise tips — prefer main-path skills. */
  tips?: LocalizedString[]
  agentPanel?: AgentPanel
  samplePrompt?: LocalizedString
  footnote?: LocalizedString
  relatedAgents?: string[]
}

/** Map principal agent id → primary skill slug on the kit site (not GitHub blob). */
export const AGENT_SKILL_SLUG: Record<string, string> = {
  pm: 'reqs',
  designer: 'design',
  developer: 'dev',
  tester: 'e2e',
  techlead: 'docs',
}

export const GITHUB_REPO = 'https://github.com/polyms/ai-kit'

export const skillOverlays: SkillOverlay[] = [
  {
    name: 'setup',
    invoke: '/setup',
    slug: 'setup',
    description: {
      en: 'Configure canonical project data, execution routes, issue tracker, domain docs and agent pointers.',
      vi: 'Cấu hình nguồn dữ liệu chính thức, đường thực thi, issue tracker, tài liệu domain và agent.',
    },
    invocation: 'user',
    domain: 'repo-config',
    samplePrompt: '/setup',
    githubPath: 'skills/setup/',
    summary: {
      en: 'One-time setup for a project: where issues live, how docs are laid out, and which agent files the pipeline should use.',
      vi: 'Cấu hình một lần cho dự án: issue nằm đâu, docs bố cục thế nào, và pipeline nên dùng file agent nào.',
    },
    whenToUse: {
      en: 'New repo, or the first time you wire ai-kit into a project. Run this before `/reqs`, `/task`, or `/track`.',
      vi: 'Repo mới, hoặc lần đầu gắn ai-kit vào dự án. Chạy trước `/reqs`, `/task`, hoặc `/track`.',
    },
    pipeline: {
      upstream: {
        en: 'Install (`npx skills add`) — skills into your editor',
        vi: 'Cài đặt (`npx skills add`) — đưa skill vào editor',
      },
      downstream: {
        en: '/align, /reqs, /track, and the rest of the pipeline',
        vi: '/align, /reqs, /track, và các bước còn lại của pipeline',
      },
    },
    boundaries: {
      en: 'Does not install skills — that is `npx skills add`. Does not handle day-to-day repo maintenance.',
      vi: 'Không cài skill — việc đó là `npx skills add`. Cũng không phải bảo trì repo hàng ngày.',
    },
    prerequisites: [
      {
        en: 'Skills installed with `npx skills add` for your client: Cursor, Claude Code, Codex, or Copilot.',
        vi: 'Đã cài skill bằng `npx skills add` cho client đang dùng: Cursor, Claude Code, Codex hoặc Copilot.',
      },
      {
        en: 'You are in the target project repo (not only the ai-kit repo).',
        vi: 'Bạn đang ở repo dự án đích (không chỉ repo ai-kit).',
      },
    ],
    howTo: [
      {
        en: 'In your target project, select `/setup` in Cursor, Claude Code, or Copilot. In Codex CLI/IDE, select `$setup` or use `/skills`; desktop clients can use their skill picker.',
        vi: 'Trong dự án đích, chọn `/setup` trên Cursor, Claude Code hoặc Copilot. Với Codex CLI/IDE, chọn `$setup` hoặc dùng `/skills`; trên desktop, dùng bộ chọn skill.',
      },
      {
        en: 'Answer where issues live, docs language, and domain layout — one decision at a time.',
        vi: 'Trả lời issue nằm đâu, ngôn ngữ docs, và bố cục domain — từng quyết định một.',
      },
      {
        en: 'Confirm the agent writes `docs/agents/` pointers and related config for this repo.',
        vi: 'Xác nhận agent ghi pointer trong `docs/agents/` và cấu hình liên quan cho repo này.',
      },
      {
        en: 'Restart or refresh the chat, then run `/align` or `/track` as needed.',
        vi: 'Restart hoặc làm mới chat, rồi chạy `/align` hoặc `/track` khi cần.',
      },
    ],
    doneWhen: {
      en: 'The repo has setup artifacts so `/reqs`, `/task`, and `/track` can find the tracker and docs layout.',
      vi: 'Repo đã có artifact setup để `/reqs`, `/task`, và `/track` tìm được tracker và bố cục docs.',
    },
    tips: [
      {
        en: 'Bootstrap symlinks skills; `/setup` configures the project — do both, in that order.',
        vi: 'Bootstrap symlink skill; `/setup` cấu hình dự án — làm cả hai, theo thứ tự đó.',
      },
      {
        en: 'Run `/setup` once per repo, not before every feature.',
        vi: 'Chạy `/setup` một lần mỗi repo, không phải trước mọi feature.',
      },
    ],
  },
  {
    name: 'align',
    invoke: '/align',
    slug: 'align',
    description: {
      en: 'Agree on the plan before you build — grill decisions one question at a time, sharpen domain words, update CONTEXT.md as you go.',
      vi: 'Thống nhất kế hoạch trước khi code — hỏi xoáy từng câu một, chốt từ domain, cập nhật CONTEXT.md ngay trong lúc làm.',
    },
    invocation: 'user',
    domain: 'alignment',
    samplePrompt: {
      en: '/align\n\nGrill the plan for [feature].',
      vi: '/align\n\nGrill kế hoạch [feature].',
    },
    footnote: {
      en: 'Composes the independent align-loop and domain-modeling skills; interactive grilling stays in the conversation, while delegated work returns blockers.',
      vi: 'Dùng workflow làm rõ quyết định và mô hình domain; phiên tự động trả về câu hỏi còn vướng.',
    },
    githubPath: 'skills/align/',
    summary: {
      en: "Resolve decision branches and model domain vocabulary and ADRs, using one question at a time when needed.",
      vi: "Làm rõ nhánh quyết định, thuật ngữ domain và ADR; hỏi từng câu khi cần.",
    },
    whenToUse: {
      en: 'Before `/reqs`, `/design`, or `/dev` when scope, terms, or trade-offs are still fuzzy.',
      vi: 'Trước `/reqs`, `/design`, hoặc `/dev` khi phạm vi, thuật ngữ, hoặc đánh đổi còn mơ hồ.',
    },
    pipeline: {
      upstream: { en: 'Idea or rough plan', vi: 'Ý tưởng hoặc kế hoạch sơ bộ' },
      downstream: {
        en: '/reqs → /design → /dev',
        vi: '/reqs → /design → /dev',
      },
    },
    boundaries: {
      en: 'Does not write a PRD; use the discovery or lean branch of `/reqs`. Does not implement code.',
      vi: 'Không viết PRD; dùng nhánh khám phá hoặc lean của `/reqs`. Không implement code.',
    },
    prerequisites: [
      {
        en: 'Skills installed; `/setup` done if you will publish later.',
        vi: 'Đã cài skill; đã `/setup` nếu sắp publish.',
      },
      {
        en: 'A fuzzy idea, plan, or feature name — exact scope can wait.',
        vi: 'Có ý tưởng, kế hoạch, hoặc tên feature còn mơ hồ — phạm vi chính xác có thể chờ.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/align` and name the feature or plan to grill.',
        vi: 'Gọi `/align` và nêu feature hoặc kế hoạch cần hỏi xoáy.',
      },
      {
        en: 'Answer one question at a time — pick A/B/C/D when offered (recommended option marked).',
        vi: 'Trả lời từng câu một — chọn A/B/C/D khi có (option đề xuất đã đánh dấu).',
      },
      {
        en: 'Let the agent update `CONTEXT.md` with shared vocabulary as you go.',
        vi: 'Để agent cập nhật `CONTEXT.md` với từ vựng chung trong lúc làm.',
      },
      {
        en: 'When decisions are clear, follow the `## Next Step` cue (`/reqs`, `/design`, or `/dev`).',
        vi: 'Khi quyết định đã rõ, làm theo gợi ý `## Next Step` (`/reqs`, `/design`, hoặc `/dev`).',
      },
    ],
    doneWhen: {
      en: 'Major forks are settled, domain words live in `CONTEXT.md`, and the next pipeline skill is named.',
      vi: 'Các nhánh quyết định lớn đã chốt, từ domain nằm trong `CONTEXT.md`, và skill pipeline tiếp theo đã được nêu.',
    },
    tips: [
      {
        en: 'Still need discovery or a long PRD? Next is `/reqs`. Aligned and ready to publish lean? Use `/reqs`.',
        vi: 'Còn cần khám phá hoặc PRD dài? Tiếp là `/reqs`. Đã align và muốn publish bản gọn? Dùng `/reqs`.',
      },
      {
        en: 'The grill stays in this chat — there is no `align` subagent.',
        vi: 'Hỏi xoáy diễn ra trong chat này — không có subagent `align`.',
      },
    ],
  },
  {
    name: 'reqs',
    invoke: '/reqs',
    slug: 'reqs',
    description: {
      en: 'Requirements work — discovery, enterprise PRD, user stories, acceptance criteria, scope, and prioritization. Publishes only through the explicitly authorized lean PRD branch.',
      vi: 'Làm yêu cầu sản phẩm — khám phá, PRD đầy đủ, user story, tiêu chí chấp nhận, phạm vi, và ưu tiên. Không xuất bản lên tracker.',
    },
    invocation: 'user',
    domain: 'requirements',
    samplePrompt: '/reqs\n\n[feature]\nUsers: [who]\nSuccess metric: [what]\nDeadline: [when]',
    githubPath: 'skills/reqs/',
    relatedAgents: ['pm'],
    agentPanel: {
      role: 'PRINCIPAL PM',
      owns: ['PRD', 'user stories', 'acceptance criteria', 'scope'],
      invokeHint: {
        en: 'Use the pm to write a PRD for [feature]',
        vi: 'Nhờ agent pm viết PRD cho [tính năng]',
      },
    },
    summary: {
      en: "Discover requirements, write enterprise or lean PRDs, and publish aligned specifications only when authorized.",
      vi: "Làm rõ yêu cầu, viết PRD enterprise hoặc lean, và xuất bản đặc tả đã thống nhất khi được phép.",
    },
    whenToUse: {
      en: 'When you still need discovery, a formal PRD, prioritization, or stakeholder-ready requirements — not the post-align publish path.',
      vi: 'Khi còn cần khám phá, PRD formal, sắp xếp ưu tiên, hoặc req sẵn sàng trình stakeholder — không phải đường xuất bản sau `/align`.',
    },
    pipeline: {
      upstream: { en: '/align (recommended)', vi: '/align (nên chạy trước)' },
      downstream: {
        en: '/reqs (to publish), /task, /design, /dev',
        vi: '/reqs (để xuất bản), /task, /design, /dev',
      },
    },
    boundaries: {
      en: 'Lean PRD publication requires the explicit publish intent and approval gates. Does not design UI layout — that is `/design`.',
      vi: 'Không xuất bản PRD gọn từ chat — việc đó của `/reqs`. Không thiết kế layout UI — đó là `/design`.',
    },
    prerequisites: [
      {
        en: 'Problem and users are roughly known (or you want discovery first).',
        vi: 'Đã nắm sơ problem và user (hoặc muốn discovery trước).',
      },
      {
        en: '`/align` recommended when trade-offs or terms are still fuzzy.',
        vi: 'Nên `/align` trước khi đánh đổi hoặc thuật ngữ còn mơ hồ.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/reqs` with the feature, users, success metric, and any deadline.',
        vi: 'Gọi `/reqs` kèm feature, user, success metric, và deadline nếu có.',
      },
      {
        en: 'Confirm the problem statement and scope boundary when asked.',
        vi: 'Xác nhận problem statement và ranh giới phạm vi khi được hỏi.',
      },
      {
        en: 'Review the enterprise PRD / stories in chat — fill or mark `[NEEDS CLARIFICATION]`.',
        vi: 'Rà PRD đầy đủ / story trong chat — điền hoặc đánh `[NEEDS CLARIFICATION]`.',
      },
      {
        en: 'When ready, request the lean PRD publication branch of `/reqs`; do not repeat discovery.',
        vi: 'Khi sẵn sàng, yêu cầu nhánh publish PRD gọn của `/reqs`; không hỏi lại phần đã thống nhất.',
      },
    ],
    doneWhen: {
      en: 'You have a testable PRD or story set in chat with explicit in/out of scope — still unpublished until `/reqs`.',
      vi: 'Đã có PRD hoặc bộ story có AC trong chat, in/out of scope rõ — chưa publish cho tới `/reqs`.',
    },
    tips: [
      {
        en: '`/reqs` drafts by default. Explicit publication uses the lean workflow and mapped tracker policy.',
        vi: '`/reqs` mặc định soạn nháp; chỉ xuất bản bằng nhánh lean PRD khi được phép.',
      },
      {
        en: 'For deep PM work, ask to use the `pm` agent.',
        vi: 'Cho công việc PM sâu, nhờ dùng agent `pm`.',
      },
    ],
  },
  {
    name: 'polish',
    invoke: '/polish',
    slug: 'polish',
    domain: 'design',
    invocation: 'model',
    githubPath: 'skills/polish/',
    description: {
      en: 'Refine existing UI and establish reusable visual preferences without changing product behavior or requiring a new design spec.',
      vi: 'Tinh chỉnh giao diện hiện có và xây dựng visual preferences có thể tái sử dụng, giữ nguyên hành vi và không cần đặc tả mới.',
    },
    summary: {
      en: 'Establish product-scoped visual preferences or use them to guide design, implementation and visual critique of an existing UI.',
      vi: 'Xây dựng visual preferences theo phạm vi sản phẩm hoặc dùng chúng để định hướng thiết kế, triển khai và đánh giá giao diện hiện có.',
    },
    whenToUse: {
      en: 'An existing UI needs visual refinement, or the user wants to establish or update visual preferences.',
      vi: 'Giao diện cần tinh chỉnh thị giác, hoặc người dùng muốn xây dựng hay cập nhật visual preferences.',
    },
    boundaries: {
      en: 'No new feature, rebrand, design-system migration, or functional changes without approval. Use /design for a new spec.',
      vi: 'Không tự thêm tính năng, đổi thương hiệu, design system hoặc hành vi. Dùng /design khi cần đặc tả mới.',
    },
    prerequisites: [{ en: 'An existing UI for refinement, or a product/app scope for visual preferences.', vi: 'Giao diện hiện có để tinh chỉnh, hoặc phạm vi sản phẩm/ứng dụng để xây dựng visual preferences.' }],
    howTo: [
      { en: 'Reuse scoped visual preferences, or help establish them from user feedback and comparable references. Save confirmed preferences only when authorized.', vi: 'Tái sử dụng visual preferences đúng phạm vi, hoặc xây dựng từ phản hồi và reference tương đồng. Chỉ lưu preferences đã xác nhận khi được phép.' },
      { en: 'For UI refinement, inspect the screen, repo design guidance and comparable pages; assess composition, color and typography.', vi: 'Khi tinh chỉnh UI, quan sát màn hình, hướng dẫn thiết kế repo và trang tương đồng; đánh giá bố cục, màu sắc và typography.' },
      { en: 'Explore distinct visual candidates for systemic debt and select through visual critique; preserve the shared design language.', vi: 'Tạo các phương án thị giác khác biệt khi bố cục có vấn đề hệ thống, chọn qua đánh giá hình ảnh và giữ ngôn ngữ thiết kế chung.' },
      { en: 'Implement the requested refinement when authorized; audit only when requested or edits are blocked. Compare visual and functional results.', vi: 'Thực hiện tinh chỉnh trong phạm vi được phép; chỉ audit khi được yêu cầu hoặc không thể sửa. Đối chiếu kết quả thị giác và chức năng.' },
    ],
    doneWhen: {
      en: 'Preference-only work delivers a scoped draft or verified authorized update. UI refinement preserves repo design and behavior, with applicable visual evidence.',
      vi: 'Xây dựng preferences cho ra bản nháp đúng phạm vi hoặc bản cập nhật đã xác minh và được phép. Tinh chỉnh UI giữ design chung, hành vi và có bằng chứng thị giác phù hợp.',
    },
    samplePrompt: { en: 'Help me establish visual preferences for this product, then polish the dashboard without changing behavior.', vi: 'Giúp tôi xây dựng visual preferences cho sản phẩm, sau đó polish dashboard mà không đổi hành vi.' },
  },
  {
    name: 'design',
    invoke: '/design',
    slug: 'design',
    description: {
      en: 'Turn a PRD or feature brief into an engineering-ready UI spec using the existing project design system.',
      vi: 'Biến PRD hoặc tóm tắt tính năng thành đặc tả UI sẵn sàng cho kỹ thuật, map theo design system hiện có của dự án.',
    },
    invocation: 'user',
    domain: 'design',
    samplePrompt: '/design\n\nPRD #42',
    githubPath: 'skills/design/',
    relatedAgents: ['designer'],
    agentPanel: {
      role: 'PRINCIPAL DESIGNER',
      owns: ['docs/design/', 'project design-system component maps'],
      invokeHint: {
        en: 'Use the designer to spec UI from PRD #42',
        vi: 'Nhờ agent designer viết đặc tả giao diện từ PRD #42',
      },
    },
    summary: {
      en: 'Write UI specs at `docs/design/<feature>.md` — flows, empty/loading/error/success states, accessibility, and project component maps.',
      vi: 'Viết đặc tả UI tại `docs/design/<feature>.md` — luồng, bốn trạng thái empty/loading/error/success, a11y, và map component của dự án.',
    },
    whenToUse: {
      en: 'A PRD exists and screens or flows need a spec before `/dev` ships UI.',
      vi: 'Đã có PRD và màn hình hoặc luồng cần đặc tả trước khi `/dev` ship UI.',
    },
    pipeline: {
      upstream: {
        en: '/align → /reqs',
        vi: '/align → /reqs',
      },
      downstream: '/dev',
    },
    boundaries: {
      en: 'Does not rewrite product scope (`/reqs`). Does not place code seams (`arch`). Does not document the ui-kit API (`/ui-kit` in the lib repo).',
      vi: 'Không viết lại phạm vi sản phẩm (`/reqs`). Không đặt seam trong code (`arch`). Không viết tài liệu API ui-kit (`/ui-kit` ở lib repo).',
    },
    prerequisites: [
      {
        en: 'A PRD or feature brief (tracker issue or chat draft).',
        vi: 'Có PRD hoặc tóm tắt feature (issue tracker hoặc bản nháp trong chat).',
      },
      {
        en: 'UI work is in scope for this slice.',
        vi: 'Công việc UI nằm trong phạm vi lát cắt này.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/design` and point at the PRD (e.g. PRD #42).',
        vi: 'Gọi `/design` và chỉ PRD (ví dụ PRD #42).',
      },
      {
        en: 'Walk screens and flows — confirm empty, loading, error, and success states.',
        vi: 'Đi qua màn hình và luồng — chốt trạng thái empty, loading, error, success.',
      },
      {
        en: 'Confirm the spec lands at `docs/design/<feature>.md` with project component maps.',
        vi: 'Xác nhận đặc tả nằm tại `docs/design/<feature>.md` kèm map component của dự án.',
      },
      {
        en: 'Hand off to `/dev` with the design path.',
        vi: 'Giao cho `/dev` kèm đường dẫn design.',
      },
    ],
    doneWhen: {
      en: 'An engineering-ready UI spec exists under `docs/design/` covering flows, four states, a11y, and component maps.',
      vi: 'Đã có đặc tả UI sẵn sàng kỹ thuật dưới `docs/design/` gồm luồng, bốn trạng thái, a11y, và map component.',
    },
    tips: [
      {
        en: 'Long sessions: ask to use the `designer` agent.',
        vi: 'Session dài: nhờ dùng agent `designer`.',
      },
      {
        en: 'Product scope changes belong in `/reqs`, not in the design pass.',
        vi: 'Đổi phạm vi sản phẩm thuộc `/reqs`, không nằm trong vòng design.',
      },
    ],
  },
  {
    name: 'dev',
    invoke: '/dev',
    slug: 'dev',
    description: {
      en: 'Ship production code from a spec — TDD at confirmed seams, solution ladder, scope check, and debugging.',
      vi: 'Ship code production từ đặc tả — TDD tại seam đã chốt, thang giải pháp, tự kiểm phạm vi, và gỡ lỗi.',
    },
    invocation: 'model',
    domain: 'implementation',
    samplePrompt: '/dev\n\n[feature] — docs/prd/feature-x.md',
    githubPath: 'skills/dev/',
    relatedAgents: ['developer'],
    agentPanel: {
      role: 'PRINCIPAL ENGINEER',
      owns: ['production code', 'TDD', 'solution ladder', 'scope self-check', 'status report', 'debugging'],
      invokeHint: {
        en: 'Use the developer to implement [feature] from spec',
        vi: 'Nhờ agent developer triển khai [tính năng] từ đặc tả',
      },
    },
    summary: {
      en: "Prepare feature specifications when missing, implement approved behavior and debug with verified tests.",
      vi: "Chuẩn bị đặc tả còn thiếu, triển khai hành vi đã duyệt và sửa lỗi bằng kiểm thử có bằng chứng.",
    },
    whenToUse: {
      en: 'The spec is ready (`ready-for-agent` issue, PRD, or `docs/design/`). Pick up one vertical slice at a time.',
      vi: 'Đặc tả đã sẵn (`ready-for-agent`, PRD, hoặc `docs/design/`). Nhận từng lát cắt dọc một.',
    },
    pipeline: {
      upstream: {
        en: '/design or agent brief from `/track`',
        vi: '/design hoặc agent brief từ `/track`',
      },
      downstream: '/code-review',
    },
    boundaries: {
      en: 'Does not write requirements or UI specs. Pre-merge review is `/code-review`, not part of the `/dev` loop.',
      vi: 'Không viết yêu cầu hay đặc tả UI. Rà soát trước merge là `/code-review`, không nằm trong vòng `/dev`.',
    },
    prerequisites: [
      {
        en: 'A ready spec: PRD, `docs/design/`, or `ready-for-agent` brief.',
        vi: 'Đặc tả sẵn: PRD, `docs/design/`, hoặc tóm tắt `ready-for-agent`.',
      },
      {
        en: 'One vertical slice — not the whole epic at once.',
        vi: 'Một lát cắt dọc — không ôm cả epic một lần.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/dev` (or ask to use the `developer` agent) with the spec path or issue.',
        vi: 'Gọi `/dev` (hoặc nhờ agent `developer`) kèm đường dẫn spec hoặc issue.',
      },
      {
        en: 'Confirm seams and climb the solution ladder before writing production code.',
        vi: 'Chốt seam và leo thang giải pháp trước khi viết code production.',
      },
      {
        en: 'Expect TDD at the seams you confirmed — tests first where the skill requires it.',
        vi: 'Kỳ vọng TDD tại seam đã chốt — test trước khi skill yêu cầu.',
      },
      {
        en: 'When the slice is green, run `/code-review` before merge.',
        vi: 'Khi lát cắt đã xanh, chạy `/code-review` trước khi merge.',
      },
    ],
    doneWhen: {
      en: 'The vertical slice is implemented with tests at confirmed seams and ready for `/code-review`.',
      vi: 'Lát cắt đã implement kèm test tại seam đã chốt và sẵn sàng cho `/code-review`.',
    },
    tips: [
      {
        en: 'Do not invent requirements mid-flight — escalate to `/reqs` or `/align`.',
        vi: 'Không bịa yêu cầu giữa chừng — escalate lên `/reqs` hoặc `/align`.',
      },
      {
        en: 'Deploy/CI breakage is `/devops`, not a feature `/dev` pass.',
        vi: 'Deploy/CI gãy là `/devops`, không phải vòng `/dev` feature.',
      },
    ],
  },
  {
    name: 'docs',
    invoke: '/docs',
    slug: 'docs',
    description: {
      en: 'Write developer docs — API reference, tutorials, integration guides, and migration notes.',
      vi: 'Viết tài liệu cho developer — tham chiếu API, hướng dẫn, tích hợp, và ghi chú migration.',
    },
    invocation: 'user',
    domain: 'docs',
    samplePrompt: {
      en: '/docs\n\nTutorial: wire Cursor to the kit MCP and search Knowledge (intent: incident)',
      vi: '/docs\n\nHướng dẫn: gắn Cursor với kit MCP và tìm Knowledge (intent: incident)',
    },
    githubPath: 'skills/docs/',
    relatedAgents: ['techlead'],
    agentPanel: {
      role: 'PRINCIPAL TECH LEAD',
      owns: ['API reference', 'tutorials', 'integration guides', 'migration notes'],
      invokeHint: { en: 'Use the techlead to [task]', vi: 'Nhờ agent techlead làm [công việc]' },
    },
    summary: {
      en: 'Document shipped surfaces so a new integrator can follow them without Slack. Verify examples against real code — not PRDs, not feature work.',
      vi: 'Tài liệu hóa bề mặt đã ship để người tích hợp mới làm theo được mà không cần hỏi Slack. Kiểm ví dụ khớp code thật — không phải PRD, không phải làm feature.',
    },
    whenToUse: {
      en: 'After a public API, MCP, or CLI ships, or when docs have drifted from the code.',
      vi: 'Sau khi API công khai, MCP, hoặc CLI đã ship, hoặc khi docs lệch so với code.',
    },
    pipeline: {
      upstream: {
        en: '/dev (shipped seam) or an existing schema/MCP',
        vi: '/dev (seam đã ship) hoặc schema/MCP sẵn có',
      },
      downstream: {
        en: 'Published docs path / optional `/e2e` how-to',
        vi: 'Đường docs đã publish / tùy chọn hướng dẫn cho `/e2e`',
      },
    },
    boundaries: {
      en: 'Does not write product requirements (`/reqs`). Does not implement features (`/dev`). Does not write marketing copy.',
      vi: 'Không viết yêu cầu sản phẩm (`/reqs`). Không implement feature (`/dev`). Không viết nội dung marketing.',
    },
    prerequisites: [
      {
        en: 'A shipped public surface (API, MCP, CLI) or docs that drifted from code.',
        vi: 'Bề mặt công khai đã ship (API, MCP, CLI) hoặc docs lệch so với code.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/docs` with the audience and doc type (tutorial, API reference, migration).',
        vi: 'Gọi `/docs` kèm audience và loại tài liệu (hướng dẫn, tham chiếu API, migration).',
      },
      {
        en: 'Point at the real code or MCP paths the examples must match.',
        vi: 'Chỉ đường dẫn code hoặc MCP mà ví dụ phải khớp.',
      },
      {
        en: 'Review the draft against a fresh integrator path — no Slack required.',
        vi: 'Rà bản nháp theo đường người tích hợp mới — không cần hỏi Slack.',
      },
      {
        en: 'Publish to the agreed docs path; optionally add an `/e2e` how-to if journeys matter.',
        vi: 'Publish vào đường docs đã chốt; tùy chọn thêm hướng dẫn `/e2e` nếu hành trình quan trọng.',
      },
    ],
    doneWhen: {
      en: 'Verified developer docs exist for the surface and examples match real code.',
      vi: 'Đã có docs developer đã kiểm chứng cho bề mặt đó và ví dụ khớp code thật.',
    },
  },
  {
    name: 'craft',
    invoke: '/craft',
    slug: 'craft',
    description: {
      en: 'Guide for writing and editing ai-kit skills — keep them predictable, prune sprawl, get invocation right.',
      vi: 'Hướng dẫn viết và sửa skill ai-kit — giữ dự đoán được, cắt lan man, gọi lệnh đúng kiểu.',
    },
    invocation: 'user',
    domain: 'authoring',
    samplePrompt: '/craft\n\nskills/reqs/SKILL.md',
    githubPath: 'skills/craft/',
    summary: {
      en: 'Author or refactor skills under `skills/` and `agents/` so the same process runs every time — not the same output.',
      vi: 'Viết hoặc refactor skill trong `skills/` và `agents/` để cùng một quy trình chạy mỗi lần — không phải cùng một output.',
    },
    whenToUse: {
      en: 'Creating or refactoring skills under `skills/` or `agents/`.',
      vi: 'Khi tạo mới hoặc refactor skill trong `skills/` hoặc `agents/`.',
    },
    pipeline: {
      upstream: { en: 'Skill or agent file to improve', vi: 'File skill hoặc agent cần cải thiện' },
      downstream: { en: 'Committed skill changes', vi: 'Thay đổi skill đã commit' },
    },
    boundaries: {
      en: 'Not for shipping product features in app repos — meta-authoring for ai-kit only.',
      vi: 'Không dùng để ship feature sản phẩm trong app repo — chỉ biên soạn meta cho ai-kit.',
    },
    prerequisites: [
      {
        en: 'Working tree is the ai-kit repo (or a fork) with a skill/agent path to improve.',
        vi: 'Working tree là repo ai-kit (hoặc fork) có đường dẫn skill/agent cần cải thiện.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/craft` and name the skill or agent file (e.g. `skills/reqs/SKILL.md`).',
        vi: 'Gọi `/craft` và nêu file skill hoặc agent (ví dụ `skills/reqs/SKILL.md`).',
      },
      {
        en: 'Ask for sprawl, no-ops, or invocation review as needed.',
        vi: 'Yêu cầu rà sprawl, no-op, hoặc cách gọi lệnh nếu cần.',
      },
      {
        en: 'Apply the suggested edits; keep the process predictable, not the output identical.',
        vi: 'Áp sửa đề xuất; giữ quy trình dự đoán được, không bắt output giống hệt.',
      },
      {
        en: 'Commit skill changes when ready.',
        vi: 'Commit thay đổi skill khi sẵn sàng.',
      },
    ],
    doneWhen: {
      en: 'The skill or agent file is tighter, invocation is correct, and no silent no-ops remain in the playbook.',
      vi: 'File skill hoặc agent gọn hơn, cách gọi đúng, và không còn no-op im lặng trong playbook.',
    },
  },
  {
    name: 'arch',
    invoke: '/arch',
    slug: 'arch',
    description: {
      en: 'Architecture vocabulary for deep modules — seam, depth, leverage, locality, design-it-twice.',
      vi: 'Từ vựng kiến trúc cho module sâu — seam, depth, leverage, locality, design-it-twice.',
    },
    invocation: 'model',
    domain: 'architecture',
    footnote: {
      en: 'Model-invoked — the agent reaches this when placing seams or deepening a module.',
      vi: 'Agent tự gọi — agent tìm tới đây khi cần đặt seam hoặc làm sâu module.',
    },
    githubPath: 'skills/arch/',
    relatedAgents: ['techlead'],
    agentPanel: {
      role: 'PRINCIPAL TECH LEAD',
      owns: ['seams', 'depth', 'leverage', 'design-it-twice'],
      invokeHint: {
        en: 'Use the techlead to place seams for [module]',
        vi: 'Nhờ agent techlead đặt seam cho [module]',
      },
    },
    summary: {
      en: "Design deep modules and assess architectural refactor candidates with evidence and testable seams.",
      vi: "Thiết kế module sâu, đánh giá phương án refactor kiến trúc bằng bằng chứng và seam kiểm thử.",
    },
    whenToUse: {
      en: 'Automatically when designing module seams or deepening interfaces; invoke explicitly for architecture discussions.',
      vi: 'Tự động khi thiết kế seam hoặc làm sâu interface; gọi rõ khi cần thảo luận kiến trúc.',
    },
    pipeline: {
      upstream: { en: 'Implementation or design context', vi: 'Ngữ cảnh từ implement hoặc design' },
      downstream: {
        en: 'Better `/dev` or `/design` decisions',
        vi: 'Quyết định tốt hơn cho `/dev` hoặc `/design`',
      },
    },
    boundaries: {
      en: 'Not visual UI design; use arch-refactor for repository assessment and candidate reports.',
      vi: 'Không phải thiết kế giao diện; dùng arch-refactor cho đánh giá kiến trúc và báo cáo phương án.',
    },
    prerequisites: [
      {
        en: 'Usually none — the agent discovers `arch` when placing seams. Optional: open a chat about module boundaries.',
        vi: 'Thường không cần — agent tự tìm `arch` khi đặt seam. Tùy chọn: mở chat về ranh giới module.',
      },
    ],
    howTo: [
      {
        en: 'Prefer letting `/dev` or `/design` pull `arch` in when seams matter.',
        vi: 'Ưu tiên để `/dev` hoặc `/design` gọi `arch` khi cần seam.',
      },
      {
        en: 'Or ask explicitly to discuss seam, depth, leverage, locality, or design-it-twice.',
        vi: 'Hoặc hỏi rõ để thảo luận seam, depth, leverage, locality, hoặc design-it-twice.',
      },
      {
        en: 'Apply the vocabulary to the module you are changing — do not invent a parallel glossary.',
        vi: 'Áp từ vựng vào module đang đổi — không bịa glossary song song.',
      },
      {
        en: 'For a maintenance scan of deepening debt, use `/arch-refactor` instead.',
        vi: 'Để quét bảo trì nợ làm sâu, dùng `/arch-refactor` thay thế.',
      },
    ],
    doneWhen: {
      en: 'Seam and depth decisions use shared `arch` terms and inform the current `/dev` or `/design` work.',
      vi: 'Quyết định seam và depth dùng từ `arch` chung và phục vụ việc `/dev` hoặc `/design` hiện tại.',
    },
  },
  {
    name: 'devops',
    invoke: '/devops',
    slug: 'devops',
    description: {
      en: 'Deploy, CI, and infra — go from symptom to fix via Knowledge (`intent: incident`), with SEV and post-mortem templates.',
      vi: 'Deploy, CI, và hạ tầng — đi từ triệu chứng tới cách xử lý qua Knowledge (`intent: incident`), kèm mẫu SEV và post-mortem.',
    },
    invocation: 'model',
    domain: 'devops',
    samplePrompt: {
      en: '/devops\n\nVercel deploy failed on TanStack Start monorepo',
      vi: '/devops\n\nVercel deploy fail trên monorepo TanStack Start',
    },
    githubPath: 'skills/devops/',
    relatedAgents: ['developer', 'techlead'],
    agentPanel: {
      role: 'PRINCIPAL ENGINEER · TECH LEAD',
      owns: ['incident knowledge', 'stack profiles', 'deploy/CI fixes', 'SEV/post-mortem'],
      invokeHint: {
        en: 'Use the developer to [symptom] — or techlead for SEV ownership',
        vi: 'Nhờ agent developer xử lý [triệu chứng] — hoặc techlead nếu cần chủ trì SEV',
      },
    },
    summary: {
      en: 'When deploy or CI breaks: search Knowledge with `intent: incident`, confirm cause, fix, verify, then close with SEV or post-mortem templates when severity warrants it.',
      vi: 'Khi deploy hoặc CI gãy: tìm Knowledge với `intent: incident`, chốt nguyên nhân, sửa, xác minh, rồi đóng bằng mẫu SEV hoặc post-mortem khi mức độ đủ nặng.',
    },
    whenToUse: {
      en: 'Vercel or build failures, monorepo deploy traps, CI infra changes — search Knowledge (`intent: incident`) before changing config.',
      vi: 'Deploy Vercel hoặc build lỗi, monorepo dính bẫy deploy, hoặc đổi hạ tầng CI — tìm Knowledge (`intent: incident`) trước khi sửa config.',
    },
    pipeline: {
      upstream: {
        en: 'App deploy docs (e.g. `apps/*/DEPLOY.md`)',
        vi: 'Tài liệu deploy của app (ví dụ `apps/*/DEPLOY.md`)',
      },
      downstream: {
        en: 'Verified green deploy/CI (+ post-mortem when SEV1/SEV2)',
        vi: 'Deploy/CI xanh đã xác minh (+ post-mortem nếu SEV1/SEV2)',
      },
    },
    boundaries: {
      en: 'Not application feature code — operational playbooks and infra config. Design seams → `arch`; feature work → `/dev`.',
      vi: 'Không phải code feature ứng dụng — đây là sổ tay vận hành và config hạ tầng. Đặt seam → `arch`; làm feature → `/dev`.',
    },
    prerequisites: [
      {
        en: 'A deploy/CI/infra symptom (logs, failing job, host error).',
        vi: 'Có triệu chứng deploy/CI/hạ tầng (log, job fail, lỗi host).',
      },
      {
        en: 'Knowledge MCP or kit site Knowledge available when searching incidents.',
        vi: 'Có Knowledge MCP hoặc Knowledge trên kit site khi tìm incident.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/devops` with the symptom (e.g. Vercel deploy failed on TanStack Start).',
        vi: 'Gọi `/devops` kèm triệu chứng (ví dụ Vercel deploy fail trên TanStack Start).',
      },
      {
        en: 'Require Knowledge search with `intent: incident` before changing config.',
        vi: 'Yêu cầu tìm Knowledge với `intent: incident` trước khi sửa config.',
      },
      {
        en: 'Confirm cause, apply the fix, and verify green deploy/CI.',
        vi: 'Chốt nguyên nhân, áp fix, và xác minh deploy/CI xanh.',
      },
      {
        en: 'For SEV1/SEV2, close with SEV or post-mortem templates (`techlead` owns SEV).',
        vi: 'Với SEV1/SEV2, đóng bằng mẫu SEV hoặc post-mortem (`techlead` chủ trì SEV).',
      },
    ],
    doneWhen: {
      en: 'Deploy/CI is verified green (or rolled back safely) and severity paperwork is done when required.',
      vi: 'Deploy/CI đã xác minh xanh (hoặc rollback an toàn) và giấy tờ mức độ nghiêm trọng đã xong khi cần.',
    },
  },
  {
    name: 'build-feature-map',
    invoke: '/build-feature-map',
    slug: 'build-feature-map',
    description: { en: 'Build and maintain a project-owned behavior index and feature-map skill.', vi: 'Tạo và duy trì bản đồ hành vi cùng skill feature map của dự án.' },
    invocation: 'user',
    domain: 'docs',
    githubPath: 'skills/build-feature-map/',
    summary: { en: 'Index feature areas using verified behavior, routes, scoped selectors and harness evidence.', vi: 'Lập chỉ mục vùng tính năng dựa trên hành vi, route, selector và bằng chứng harness đã xác minh.' },
    whenToUse: { en: 'A project needs a reusable behavior map or an existing area needs repair.', vi: 'Khi dự án cần bản đồ hành vi dùng lại hoặc cần sửa một vùng hiện có.' },
    boundaries: { en: 'Does not imply QA approval or permission to install tools; preserve the canonical map owner.', vi: 'Không tự phê duyệt QA hay cài công cụ; giữ đúng nguồn bản đồ chính thức.' },
    prerequisites: [{ en: 'Confirmed project, canonical owner, and available repository or behavior evidence.', vi: 'Dự án, nguồn sở hữu và bằng chứng repository hoặc hành vi đã xác định.' }],
    howTo: [
      { en: 'Read the target feature-map pointer and existing behavior evidence.', vi: 'Đọc pointer feature map của dự án và bằng chứng hành vi hiện có.' },
      { en: 'Seed or update only the requested areas using verified selectors and routes.', vi: 'Tạo hoặc cập nhật vùng được yêu cầu bằng selector và route đã xác minh.' },
      { en: 'Verify the index and map references, then report write status and gaps.', vi: 'Kiểm tra chỉ mục, tham chiếu bản đồ và báo trạng thái ghi cùng phần còn thiếu.' },
    ],
    doneWhen: { en: 'Map entries and index are traceable to current evidence; unsupported observations are explicit.', vi: 'Mục bản đồ và chỉ mục truy được về bằng chứng hiện tại; điểm chưa xác minh được nêu rõ.' },
    samplePrompt: { en: '/build-feature-map\n\nMap the team invitation area.', vi: '/build-feature-map\n\nLập bản đồ vùng mời thành viên.' },
  },
  {
    name: 'code-review',
    invoke: '/code-review',
    slug: 'code-review',
    description: {
      en: 'Review code since a pinned git baseline — Standards, Spec, and Simplify.',
      vi: 'Rà soát code kể từ một mốc git cố định — theo Chuẩn mực, Đặc tả, và Đơn giản hóa.',
    },
    invocation: 'model',
    domain: 'review',
    samplePrompt: {
      en: '/code-review\n\nDiff since main',
      vi: '/code-review\n\nDiff so với main',
    },
    githubPath: 'skills/code-review/',
    relatedAgents: ['techlead'],
    agentPanel: {
      role: 'PRINCIPAL TECH LEAD',
      owns: ['Standards', 'Spec', 'Simplify', 'pre-merge gate'],
      invokeHint: {
        en: 'Use the techlead to review diff since main',
        vi: 'Nhờ agent techlead rà soát diff so với main',
      },
    },
    summary: {
      en: 'Three-axis review from a fixed git point — parallel subagents, findings tagged blocker / suggestion / nit.',
      vi: 'Rà soát ba trục từ một điểm git cố định — chạy song song bằng subagent, gắn nhãn chặn / gợi ý / nhỏ.',
    },
    whenToUse: {
      en: 'Before merge, or when asked to review a branch, PR, or diff — including cuts for over-engineering.',
      vi: 'Trước khi merge, hoặc khi được nhờ rà soát nhánh, PR, hoặc diff — kể cả để cắt phần over-engineer.',
    },
    pipeline: {
      upstream: '/dev',
      downstream: { en: 'Ship', vi: 'Ship' },
    },
    boundaries: {
      en: 'Not lint-only or generic PR comments — always uses a pinned baseline. Spec is optional; Simplify always runs.',
      vi: 'Không chỉ lint hay comment PR chung — luôn neo một baseline. Đặc tả là tùy chọn; Đơn giản hóa luôn chạy.',
    },
    prerequisites: [
      {
        en: 'A branch or diff with a clear git baseline (e.g. `main`).',
        vi: 'Nhánh hoặc diff có baseline git rõ (ví dụ `main`).',
      },
      {
        en: 'Implementation for the slice is largely done (`/dev`).',
        vi: 'Phần implement lát cắt cơ bản đã xong (`/dev`).',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/code-review` and pin the baseline (e.g. review since `main`).',
        vi: 'Gọi `/code-review` và neo baseline (ví dụ rà kể từ `main`).',
      },
      {
        en: 'Let the three axes run — Standards, Spec (if provided), Simplify.',
        vi: 'Để ba trục chạy — Chuẩn mực, Đặc tả (nếu có), Đơn giản hóa.',
      },
      {
        en: 'Triage findings: fix blockers, consider suggestions, defer nits as needed.',
        vi: 'Phân loại finding: sửa blocker, cân nhắc gợi ý, để nits sau nếu cần.',
      },
      {
        en: 'Re-run or merge when blockers are clear.',
        vi: 'Chạy lại hoặc merge khi không còn blocker.',
      },
    ],
    doneWhen: {
      en: 'Findings are listed with severity and blockers are resolved or explicitly accepted before merge.',
      vi: 'Finding đã liệt kê theo mức độ và blocker đã xử lý hoặc chấp nhận rõ trước merge.',
    },
    tips: [
      {
        en: 'Always pin a baseline — “review this PR” without a base is not enough.',
        vi: 'Luôn neo baseline — “rà PR này” mà không có base là chưa đủ.',
      },
      {
        en: 'Long reviews: ask to use the `techlead` agent.',
        vi: 'Review dài: nhờ dùng agent `techlead`.',
      },
    ],
  },
  {
    name: 'collab',
    invoke: '/collab',
    slug: 'collab',
    description: {
      en: 'One feature prompt runs PM, tech lead, and design together — lean PRD, ADR only if hard to reverse, UI spec — from the codebase.',
      vi: 'Một prompt feature cho PM, tech lead, và design làm cùng nhau — PRD gọn, ADR khi khó đảo, spec UI — dựa trên codebase.',
    },
    invocation: 'model',
    domain: 'requirements',
    samplePrompt: {
      en: 'Build a CRUD user page.',
      vi: 'Làm một trang CRUD user.',
    },
    footnote: {
      en: 'Model-invoked. Naming /reqs, /design, or /dev skips this and keeps that skill.',
      vi: 'Agent tự gọi. Gọi đúng /reqs, /design, hoặc /dev thì bỏ qua collab và giữ skill đó.',
    },
    githubPath: 'skills/collab/',
    relatedAgents: ['pm', 'designer', 'techlead'],
    summary: {
      en: 'Turn "build a page" into a spec packet without invoking each principal or sitting through a discovery interview.',
      vi: 'Biến “làm một trang” thành gói spec mà không cần gọi từng agent hay ngồi phỏng vấn discovery.',
    },
    whenToUse: {
      en: 'A new screen or CRUD flow in one prompt, and you did not already name /reqs, /design, or /dev.',
      vi: 'Màn hình hoặc luồng CRUD mới trong một prompt, và anh chưa gọi /reqs, /design, hay /dev.',
    },
    pipeline: {
      upstream: { en: 'One feature prompt', vi: 'Một prompt feature' },
      downstream: 'docs/prd + docs/design → /dev',
    },
    boundaries: {
      en: 'Implements when the packet has no blocking gap. Asks once when a fork is still open. Does not publish (/reqs). Skips the ADR when the three-part test fails.',
      vi: 'Làm luôn khi gói spec không còn chỗ kẹt. Hỏi một lần khi còn ngã rẽ chưa chốt. Không publish (/reqs). Bỏ ADR khi bài test ba điều kiện không đạt.',
    },
    prerequisites: [
      {
        en: 'A repo to read — nearest list, form, or entity is the evidence.',
        vi: 'Có repo để đọc — list, form, hoặc entity gần nhất là bằng chứng.',
      },
    ],
    howTo: [
      {
        en: 'Say the feature in one prompt, for example “build a CRUD user page”.',
        vi: 'Nói feature trong một prompt, ví dụ “làm trang CRUD user”.',
      },
      {
        en: 'Answer only if the agent batches a blocking fork the repo cannot settle.',
        vi: 'Chỉ trả lời khi agent gom một ngã rẽ chặn mà repo không chốt được.',
      },
      {
        en: 'Read the lean PRD, optional ADR, and UI spec the principals wrote.',
        vi: 'Đọc PRD gọn, ADR nếu có, và spec UI mà các agent đã viết.',
      },
      {
        en: 'If no blockers remain and implementation is requested and authorized, collab hands off to /dev in the same turn.',
        vi: 'Nếu không còn blocker và được yêu cầu, cấp quyền triển khai, collab chuyển sang /dev ngay trong lượt đó.',
      },
    ],
    doneWhen: {
      en: 'The spec packet is on disk, and implementation has started unless one blocking question is still open.',
      vi: 'Gói spec đã có trên đĩa, và phần implement đã chạy trừ khi còn một câu hỏi chặn.',
    },
    tips: [
      {
        en: 'Assumptions are labeled. A [NEEDS CLARIFICATION] marker is the only open product fork.',
        vi: 'Giả định được ghi rõ. Marker [NEEDS CLARIFICATION] là ngã rẽ sản phẩm còn mở.',
      },
      {
        en: 'Copying an existing CRUD screen does not earn an ADR.',
        vi: 'Chép một màn CRUD có sẵn thì không cần ADR.',
      },
    ],
  },
  {
    name: 'arch-refactor',
    invoke: '/arch-refactor',
    slug: 'arch-refactor',
    description: {
      en: 'Scan the codebase for deepening opportunities, show a visual HTML report, then grill the candidate you pick.',
      vi: 'Quét codebase tìm chỗ làm sâu module, hiện báo cáo HTML, rồi hỏi xoáy ứng viên bạn chọn.',
    },
    invocation: 'user',
    domain: 'architecture',
    samplePrompt: {
      en: '/arch-refactor\n\nFocus: [module area]',
      vi: '/arch-refactor\n\nFocus: [vùng module]',
    },
    githubPath: 'skills/arch-refactor/',
    relatedAgents: ['techlead'],
    agentPanel: {
      role: 'PRINCIPAL TECH LEAD',
      owns: ['deepening scan', 'HTML report', 'grill candidate'],
      invokeHint: {
        en: 'Use the techlead to scan for deepening opportunities',
        vi: 'Nhờ agent techlead quét tìm cơ hội làm sâu module',
      },
    },
    summary: {
      en: 'Maintenance pass: find modules that should go deeper, review them in an HTML report, then stress-test the one you choose.',
      vi: 'Vòng bảo trì: tìm module nên làm sâu hơn, xem trong báo cáo HTML, rồi stress-test ứng viên bạn chọn.',
    },
    whenToUse: {
      en: 'You want a focused refactor or architecture improvement pass on an existing codebase.',
      vi: 'Khi cần một vòng refactor hoặc cải thiện kiến trúc có trọng tâm trên codebase hiện có.',
    },
    pipeline: {
      upstream: { en: 'Codebase with deepening debt', vi: 'Codebase đang có nợ làm sâu' },
      downstream: {
        en: '/align or `/dev` on the chosen candidate',
        vi: '/align hoặc `/dev` cho ứng viên đã chọn',
      },
    },
    boundaries: {
      en: 'Not greenfield architecture vocabulary — that is model-invoked `arch`. Does not implement by default (`/dev`).',
      vi: 'Không phải từ vựng kiến trúc cho dự án mới — đó là `arch` (agent tự gọi). Mặc định không tự implement (`/dev`).',
    },
    prerequisites: [
      {
        en: 'An existing codebase with suspected deepening debt.',
        vi: 'Codebase hiện có với nợ làm sâu module nghi ngờ.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/arch-refactor` and describe the area to scan (or let it explore).',
        vi: 'Gọi `/arch-refactor` và mô tả vùng cần quét (hoặc để agent khám phá).',
      },
      {
        en: 'Open the HTML report in the OS temp directory when it is written.',
        vi: 'Mở báo cáo HTML trong thư mục temp của OS khi đã ghi xong.',
      },
      {
        en: 'Pick a candidate; answer the grill questions.',
        vi: 'Chọn một ứng viên; trả lời câu hỏi xoáy.',
      },
      {
        en: 'Hand off to `/align` or `/dev` for the chosen deepening work.',
        vi: 'Giao cho `/align` hoặc `/dev` cho việc làm sâu đã chọn.',
      },
    ],
    doneWhen: {
      en: 'You have a report plus a grilled candidate and a clear next skill (`/align` or `/dev`).',
      vi: 'Đã có báo cáo kèm ứng viên đã hỏi xoáy và skill tiếp theo rõ (`/align` hoặc `/dev`).',
    },
  },
  {
    name: 'e2e',
    invoke: '/e2e',
    slug: 'e2e',
    description: {
      en: 'End-to-end test automation — Playwright flakes, CI parallelization, journey suites, and traces.',
      vi: 'Tự động hóa kiểm thử đầu cuối — flaky Playwright, chạy CI song song, bộ hành trình, và trace.',
    },
    invocation: 'user',
    domain: 'e2e',
    samplePrompt: {
      en: '/e2e\n\nPlaywright CI flakes on checkout journey',
      vi: '/e2e\n\nPlaywright CI flaky trên hành trình checkout',
    },
    githubPath: 'skills/e2e/',
    relatedAgents: ['tester'],
    agentPanel: {
      role: 'PRINCIPAL TESTER',
      owns: ['Playwright suite', 'flake elimination', 'CI sharding', 'traces'],
      invokeHint: { en: 'Use the tester to [task]', vi: 'Nhờ agent tester làm [công việc]' },
    },
    summary: {
      en: 'Keep the E2E harness and CI test jobs healthy — fix flakes, shard work, cover critical journeys. Skill id `e2e`; agent id `tester`.',
      vi: 'Giữ khung E2E và job test trên CI khỏe — sửa flaky, chia shard, cover hành trình quan trọng. Id skill là `e2e`; id agent là `tester`.',
    },
    whenToUse: {
      en: 'Flaky or slow E2E CI, new critical journey coverage, or trace-driven triage of failing test jobs.',
      vi: 'CI E2E flaky hoặc chậm, cần cover hành trình quan trọng mới, hoặc sàng lọc job fail dựa trên trace.',
    },
    pipeline: {
      upstream: { en: 'CI test failure or suite map', vi: 'CI test fail hoặc bản đồ bộ test' },
      downstream: '/dev (product bug) · `/devops` (deploy) · `/code-review`',
    },
    boundaries: {
      en: 'Not unit/seam TDD (`/dev`). Not deploy or build Knowledge fixes (`/devops`). Not the pre-merge three-axis review.',
      vi: 'Không phải TDD ở seam (`/dev`). Không sửa Knowledge cho deploy hay build (`/devops`). Không phải rà soát ba trục trước merge.',
    },
    prerequisites: [
      {
        en: 'An E2E harness or CI test jobs (often Playwright) to stabilize or extend.',
        vi: 'Có khung E2E hoặc job test CI (thường Playwright) cần ổn định hoặc mở rộng.',
      },
    ],
    howTo: [
      {
        en: 'Invoke `/e2e` with the failing journey, flake symptom, or new coverage goal.',
        vi: 'Gọi `/e2e` kèm hành trình fail, triệu chứng flaky, hoặc mục tiêu cover mới.',
      },
      {
        en: 'Share CI links or traces when available.',
        vi: 'Chia sẻ link CI hoặc trace nếu có.',
      },
      {
        en: 'Confirm wait strategy, quarantine owner, or shard plan the agent proposes.',
        vi: 'Xác nhận chiến lược wait, owner quarantine, hoặc plan shard agent đề xuất.',
      },
      {
        en: 'Re-run CI; escalate product bugs to `/dev` or deploy issues to `/devops`.',
        vi: 'Chạy lại CI; escalate bug sản phẩm sang `/dev` hoặc lỗi deploy sang `/devops`.',
      },
    ],
    doneWhen: {
      en: 'The targeted journey is green or quarantined with an owner, and CI sharding/waits are documented if changed.',
      vi: 'Hành trình mục tiêu đã xanh hoặc quarantine kèm owner, và sharding/wait đã ghi nếu có đổi.',
    },
  },
  {
    "name": "align-loop",
    "invoke": "/align-loop",
    "slug": "align-loop",
    "description": {
      "en": "Calibrated decision-tree questioning and explicit decisions, one branch at a time.",
      "vi": "Làm rõ từng nhánh quyết định với lựa chọn và khuyến nghị có căn cứ."
    },
    "invocation": "model",
    "domain": "alignment",
    "githubPath": "skills/align-loop/",
    "summary": {
      "en": "Calibrated decision-tree questioning and explicit decisions, one branch at a time.",
      "vi": "Làm rõ từng nhánh quyết định với lựa chọn và khuyến nghị có căn cứ."
    },
    "whenToUse": {
      "en": "Calibrated decision-tree questioning and explicit decisions, one branch at a time.",
      "vi": "Làm rõ từng nhánh quyết định với lựa chọn và khuyến nghị có căn cứ."
    },
    "boundaries": {
      "en": "Use align for combined alignment; domain-modeling for glossary and ADR changes.",
      "vi": "Dùng align cho phiên tổng hợp; domain-modeling cho thuật ngữ và ADR."
    },
    "prerequisites": [
      {
        "en": "Read available project context and confirmed decisions.",
        "vi": "Đọc ngữ cảnh dự án và quyết định đã xác nhận."
      }
    ],
    "howTo": [
      {
        "en": "Read existing decisions and calibrate the remaining uncertainty.",
        "vi": "Đọc quyết định hiện có và xác định phần chưa rõ."
      },
      {
        "en": "Ask one grounded decision with real options and a recommendation.",
        "vi": "Hỏi một quyết định với các lựa chọn và khuyến nghị."
      },
      {
        "en": "Record the decision and continue or report unresolved blockers.",
        "vi": "Ghi nhận quyết định, tiếp tục hoặc báo phần còn vướng."
      }
    ],
    "doneWhen": {
      "en": "Decisions and remaining blockers are explicit; authorized changes are verified.",
      "vi": "Quyết định và phần còn vướng được nêu rõ; thao tác ghi được xác minh."
    },
    "samplePrompt": {
      "en": "/align-loop\n\nCalibrated decision-tree questioning and explicit decisions, one branch at a time.",
      "vi": "/align-loop\n\nLàm rõ từng nhánh quyết định với lựa chọn và khuyến nghị có căn cứ."
    }
  },
  {
    "name": "domain-modeling",
    "invoke": "/domain-modeling",
    "slug": "domain-modeling",
    "description": {
      "en": "Sharpen domain vocabulary, maintain canonical glossary and record justified architectural decisions.",
      "vi": "Chuẩn hóa thuật ngữ nghiệp vụ, duy trì glossary và ghi nhận ADR có căn cứ."
    },
    "invocation": "model",
    "domain": "architecture",
    "githubPath": "skills/domain-modeling/",
    "summary": {
      "en": "Sharpen domain vocabulary, maintain canonical glossary and record justified architectural decisions.",
      "vi": "Chuẩn hóa thuật ngữ nghiệp vụ, duy trì glossary và ghi nhận ADR có căn cứ."
    },
    "whenToUse": {
      "en": "Sharpen domain vocabulary, maintain canonical glossary and record justified architectural decisions.",
      "vi": "Chuẩn hóa thuật ngữ nghiệp vụ, duy trì glossary và ghi nhận ADR có căn cứ."
    },
    "boundaries": {
      "en": "Reading the glossary alone is not domain modeling; do not invent approvals.",
      "vi": "Chỉ đọc glossary không phải domain modeling; không tự suy diễn phê duyệt."
    },
    "prerequisites": [
      {
        "en": "Read available project context and confirmed decisions.",
        "vi": "Đọc ngữ cảnh dự án và quyết định đã xác nhận."
      }
    ],
    "howTo": [
      {
        "en": "Read canonical terminology and relevant code or decisions.",
        "vi": "Đọc thuật ngữ chính thống, code hoặc quyết định liên quan."
      },
      {
        "en": "Challenge ambiguous terms and probe boundary scenarios.",
        "vi": "Làm rõ thuật ngữ mơ hồ và tình huống biên."
      },
      {
        "en": "Record confirmed changes or proposed ADRs; verify authorized writes.",
        "vi": "Ghi thay đổi đã xác nhận hoặc ADR đề xuất; kiểm tra thao tác ghi."
      }
    ],
    "doneWhen": {
      "en": "Decisions and remaining blockers are explicit; authorized changes are verified.",
      "vi": "Quyết định và phần còn vướng được nêu rõ; thao tác ghi được xác minh."
    },
    "samplePrompt": {
      "en": "/domain-modeling\n\nSharpen domain vocabulary, maintain canonical glossary and record justified architectural decisions.",
      "vi": "/domain-modeling\n\nChuẩn hóa thuật ngữ nghiệp vụ, duy trì glossary và ghi nhận ADR có căn cứ."
    }
  },
  ...workSkillOverlays,
  {
    name: 'impact',
    invoke: '/impact',
    slug: 'impact',
    invocation: 'model',
    domain: 'review',
    githubPath: 'skills/impact/',
    description: {
      en: 'Find what a change could break outside its diff.',
      vi: 'Tìm phần có thể hỏng ngoài phạm vi diff.',
    },
    summary: {
      en: 'Trace downstream dependencies and check the fact that determines whether the change is safe.',
      vi: 'Lần theo các thành phần phụ thuộc và kiểm chứng điều kiện quyết định thay đổi có an toàn hay không.',
    },
    whenToUse: {
      en: 'Use before shipping a change with indirect consumers or uncertain side effects.',
      vi: 'Dùng trước khi đưa vào sử dụng một thay đổi có bên sử dụng gián tiếp hoặc tác động chưa rõ.',
    },
    boundaries: {
      en: 'Use code review for Standards, Spec and Simplify checks.',
      vi: 'Dùng code-review để rà theo ba trục Standards, Spec và Simplify.',
    },
    prerequisites: [
      {
        en: 'Provide a diff or the exact base and head.',
        vi: 'Cung cấp diff hoặc đúng hai mốc base và head.',
      },
    ],
    howTo: [
      {
        en: 'Identify the changed behavior and the safety fact.',
        vi: 'Xác định hành vi thay đổi và điều kiện an toàn.',
      },
      {
        en: 'Trace indirect consumers and relevant failure paths.',
        vi: 'Lần theo bên sử dụng gián tiếp và các đường dẫn gây lỗi.',
      },
      {
        en: 'Run an authorized check and record the strongest evidence reached.',
        vi: 'Chạy phép kiểm tra được phép và ghi lại mức bằng chứng đạt được.',
      },
    ],
    doneWhen: {
      en: 'The review cites downstream risks and marks any unproven safety fact.',
      vi: 'Kết quả dẫn nguồn cho rủi ro và nêu rõ điều kiện an toàn nào chưa được chứng minh.',
    },
  },
  {
    name: 'how',
    invoke: '/how',
    slug: 'how',
    invocation: 'model',
    domain: 'architecture',
    githubPath: 'skills/how/',
    description: { en: 'Understand how existing code works.', vi: 'Hiểu cách đoạn code hiện có hoạt động.' },
    summary: {
      en: 'Follow a representative flow through its entry points, state and ownership boundaries.',
      vi: 'Theo một luồng điển hình qua điểm vào, trạng thái và ranh giới trách nhiệm.',
    },
    whenToUse: {
      en: 'Use when onboarding or preparing to change an unfamiliar subsystem.',
      vi: 'Dùng khi mới tiếp cận hoặc chuẩn bị sửa một subsystem chưa quen.',
    },
    boundaries: {
      en: 'Use why for historical rationale and arch to design a new seam.',
      vi: 'Dùng why để tìm lý do trong lịch sử và arch để thiết kế seam mới.',
    },
    prerequisites: [
      {
        en: 'Identify the target code and the question about its behavior.',
        vi: 'Xác định đoạn code và câu hỏi về hành vi của nó.',
      },
    ],
    howTo: [
      { en: 'Resolve the relevant code revision.', vi: 'Xác định revision cần đọc.' },
      { en: 'Trace a representative runtime path.', vi: 'Lần theo một luồng chạy điển hình.' },
      {
        en: 'Explain how state and responsibility pass between components.',
        vi: 'Giải thích cách trạng thái và trách nhiệm đi qua các thành phần.',
      },
    ],
    doneWhen: {
      en: 'The explanation cites code and identifies any gaps in the trace.',
      vi: 'Bài giải thích dẫn nguồn code và nêu rõ phần chưa lần theo được.',
    },
  },
  {
    name: 'why',
    invoke: '/why',
    slug: 'why',
    invocation: 'model',
    domain: 'architecture',
    githubPath: 'skills/why/',
    description: {
      en: 'Learn why a change or design decision was made.',
      vi: 'Hiểu lý do đằng sau một thay đổi hoặc quyết định thiết kế.',
    },
    summary: {
      en: "Read introducing commits, PR discussions and decision records for the authors' rationale.",
      vi: 'Đọc commit ban đầu, thảo luận trong PR và ghi chép quyết định để tìm lý do tác giả đưa ra.',
    },
    whenToUse: {
      en: 'Use when current code leaves the original decision unclear.',
      vi: 'Dùng khi code hiện tại chưa cho biết vì sao quyết định ban đầu được đưa ra.',
    },
    boundaries: {
      en: 'Use how to explain the behavior of the current code.',
      vi: 'Dùng how để giải thích hành vi của code hiện tại.',
    },
    prerequisites: [
      {
        en: 'Identify the decision or change you want explained.',
        vi: 'Xác định quyết định hoặc thay đổi cần giải thích.',
      },
    ],
    howTo: [
      {
        en: 'Find the introducing and relevant follow-up changes.',
        vi: 'Tìm thay đổi ban đầu và các thay đổi tiếp theo có liên quan.',
      },
      {
        en: 'Read the available discussion and decision records.',
        vi: 'Đọc thảo luận và ghi chép quyết định có thể truy cập.',
      },
      {
        en: 'Cite what the authors said and label inferences.',
        vi: 'Dẫn nguồn lời tác giả và đánh dấu phần suy luận.',
      },
    ],
    doneWhen: {
      en: 'The answer cites documented reasons and identifies unanswered questions.',
      vi: 'Câu trả lời dẫn nguồn cho lý do đã ghi nhận và chỉ ra câu hỏi còn bỏ ngỏ.',
    },
  },
  {
    name: 'teach',
    invoke: '/teach',
    slug: 'teach',
    invocation: 'model',
    domain: 'docs',
    githubPath: 'skills/teach/',
    description: {
      en: 'Learn how a code change or subsystem works in conversation.',
      vi: 'Tìm hiểu cách một thay đổi hoặc subsystem hoạt động qua trao đổi.',
    },
    summary: {
      en: 'Combine current behavior and recorded rationale at a pace that suits the reader.',
      vi: 'Kết hợp hành vi hiện tại và lý do đã ghi nhận, theo nhịp phù hợp với người đọc.',
    },
    whenToUse: {
      en: 'Use when a new area needs a walkthrough with room for follow-up questions.',
      vi: 'Dùng khi cần đi qua một phần mới và muốn đặt câu hỏi tiếp theo.',
    },
    boundaries: {
      en: 'Use docs when the deliverable is a standalone guide.',
      vi: 'Dùng docs khi cần một tài liệu hướng dẫn độc lập.',
    },
    prerequisites: [
      {
        en: 'Provide the target and what you want to understand.',
        vi: 'Nêu phần cần xem và điều bạn muốn hiểu.',
      },
    ],
    howTo: [
      {
        en: 'Identify what the reader wants to understand first.',
        vi: 'Xác định điều người đọc cần hiểu trước.',
      },
      {
        en: 'Use how for the mechanism and why for the rationale as needed.',
        vi: 'Dùng how để tìm hiểu cơ chế và why để tìm lý do, tùy câu hỏi.',
      },
      {
        en: 'Start with a short explanation and build up with examples.',
        vi: 'Mở đầu bằng giải thích ngắn rồi mở rộng bằng ví dụ.',
      },
    ],
    doneWhen: {
      en: 'The explanation answers the question and preserves uncertainty from the sources.',
      vi: 'Bài giải thích trả lời câu hỏi và giữ mức độ chắc chắn của nguồn.',
    },
  },
  {
    name: 'copyedit',
    invoke: '/copyedit',
    slug: 'copyedit',
    invocation: 'model',
    domain: 'authoring',
    githubPath: 'skills/copyedit/',
    description: {
      en: 'Refine existing prose for clarity and flow while preserving its meaning.',
      vi: 'Chỉnh câu chữ cho rõ ràng, mạch lạc và giữ nguyên ý.',
    },
    summary: {
      en: 'Smooth awkward wording or expand terse passages to explain ideas already present in the draft.',
      vi: 'Chỉnh câu chưa mượt hoặc viết đầy đủ hơn để làm rõ ý đã có trong bản nháp.',
    },
    whenToUse: {
      en: 'Use when a draft needs more polished wording or clearer transitions.',
      vi: 'Dùng khi bản nháp cần chỉn chu hơn hoặc cần nối ý rõ hơn.',
    },
    boundaries: {
      en: 'Use polish for visual refinement of a UI.',
      vi: 'Dùng polish để chỉnh phần nhìn của giao diện.',
    },
    prerequisites: [
      {
        en: 'Provide the prose and any audience, tone or wording constraints.',
        vi: 'Cung cấp văn bản, đối tượng đọc, giọng văn và từ ngữ cần giữ nếu có.',
      },
    ],
    howTo: [
      {
        en: 'Identify unclear references, abrupt transitions or formulaic wording.',
        vi: 'Tìm câu thiếu rõ ràng, đoạn chuyển ý gấp hoặc cách diễn đạt rập khuôn.',
      },
      {
        en: 'Refine the passages in the intended voice and expand wording where it clarifies an existing idea.',
        vi: 'Chỉnh theo giọng văn mong muốn và viết đầy đủ hơn ở chỗ cần làm rõ ý có sẵn.',
      },
      {
        en: 'Check the revision against the original claims, commitments and citations.',
        vi: 'Đối chiếu bản sửa với nhận định, cam kết và nguồn trích dẫn ban đầu.',
      },
    ],
    doneWhen: {
      en: 'The revision keeps the original claims, citations and intended tone.',
      vi: 'Bản sửa giữ nguyên nhận định, trích dẫn và giọng văn mong muốn.',
    },
  },
]
