// 简介和动态支持 **加粗** 和 [文字](链接)。用 (email) 可自动引用下方邮箱。
export const profile = {
  updated: '2026-12',
  name: 'Jinfan Lv',
  displayName: 'Jinfan (Julian) Lv',
  brand: "Jinfan's Page",
  portrait: 'assets/jinfan-lv.webp',
  // 只控制页面上的取景。换用方形头像时删除 portraitFrame 即可。
  portraitFrame: { width: 900, x: 49.3, y: 57.1 },
  role: 'M.S. Student in CS',
  institution: 'Fudan University',
  location: 'Shanghai, China',
  email: 'jflv25@m.fudan.edu.cn',
  scholar: 'https://scholar.google.com/citations?user=xsVSSlkAAAAJ',
  github: 'https://github.com/Suzukitakeko',
  x: 'https://x.com/Jack1Lv',
  orcid: '',
  siteUrl: '', // 上线后可填入正式域名（如 https://suzukitakeko.github.io/），自动生成绝对 og:image 与 canonical。
  cv: '', // 填入 PDF 路径或网址可替代自动排版的简历。
  bio: [
    'I’m **Jinfan (Julian) Lv**, a researcher at [Fudan University](https://www.fudan.edu.cn/en/) in Shanghai working on **Efficient AI**.',
    'Intelligence reveals itself less in what a model accumulates than in what it can afford to let go. My research studies the craft of subtraction and recurrence in foundation models—compressing multimodal streams, quantizing world models, preserving prior knowledge, and thinking deeper without growing heavier. I care about efficiency because weight is a gatekeeper: only when intelligence becomes light can it travel freely.',
  ],
  credo: [
    'I believe that “the free development of each is the condition for the free development of all.”',
    'And I agree with Max Weber: “Man would not have attained the possible unless time and again he had reached out for the impossible. But to do that a man must be a leader, and not only a leader but a hero as well, in a very sober sense of the word.”',
  ],
  closing: 'Always glad to correspond or exchange ideas—reach me at [email](email).',
  researchInterests: 'Efficient AI for foundation models—spanning audiovisual and visual token compression, multimodal speculative decoding, world action model quantization, continual retention, counterfactual visual grounding, and recurrent-depth language models.'
};

// 每行依次是月份和动态正文。# 加论文 id 可以跳到对应论文。默认展示最近四条。
// News 只收录论文录用、正式发表等重要学术成果。
export const news = [
  ['2026-11', '[OmniKey](#omnikey) and [QuantWAMs](#quantwams) were accepted at **AAAI 2027**.'],
  ['2026-10', '[AWARe](#aware) appeared in the **EMNLP 2026** main conference proceedings.'],
];

// 新增论文时在数组开头添加一条，id 请使用唯一的英文短名。selected 控制是否默认展示。
// 资源字段 pdf、code、project、demo、image、imageAlt、abstract 和 bibtex 均可省略。
// 正式的引用元数据可直接放入 bibtex。未填写时会按题名、作者、会议和年份自动生成。
export const publications = [
  {
    id: 'omnikey',
    selected: true,
    title: 'OmniKey: Lifecycle-Aware Audiovisual Token Compression for Omni-Modal Large Language Models',
    authors: ['Jinfan Lv', 'Juncheng Liao', 'Jiacheng Zhou', 'Maojie Wu', 'Yan Wang', 'Lizhe Qi'],
    venue: 'AAAI', year: 2027,
    conference: 'Proceedings of the AAAI Conference on Artificial Intelligence',
    pdf: 'https://github.com/Suzukitakeko/OmniKey', // 暂指向代码仓库占位，论文链接公开后替换
    code: 'https://github.com/Suzukitakeko/OmniKey',
    image: 'assets/papers/omnikey-radar.png',
    imageAlt: 'Radial benchmark retention chart comparing OmniKey against Random, FastV(A&V), and OmniZip at 25% and 35% token budgets across DailyOmni, WorldSense, OmniVideoBench, and AVUTBench.',
    summary: 'Compresses audiovisual tokens in omni-modal LLMs without retraining by aligning pruning with the decoder’s representation lifecycle.',
    abstract: 'Omni-modal large language models process text, audio, and video with a shared autoregressive decoder, but long audiovisual inputs impose substantial computation and memory costs during decoder prefill and KV cache construction. Existing training-free compression methods typically prune tokens at fixed stages or rank them using attention probabilities, disregarding representation changes across depth and potentially conflicting with efficient kernels such as FlashAttention. We introduce OmniKey, a lifecycle-aware, training-free framework whose stage-wise design is motivated by offline truncated matrix entropy (TME) profiling of layer-wise representations. Across two model sizes and two retention ratios on four audiovisual benchmarks, OmniKey achieves the best or tied-best aggregate score among the compared compression methods in every evaluated setting. At 25% retention on Qwen2.5-Omni-7B, OmniKey preserves 98.6% of full-token performance on average across the four benchmarks. Under the same setting on WorldSense, OmniKey achieves a 3.44× speedup in LLM prefill and reduces peak GPU memory by 4.55 GiB without retraining.',
    citationNote: 'Accepted at AAAI 2027. Preliminary citation pending the proceedings.'
  },
  {
    id: 'quantwams',
    selected: true,
    title: 'QuantWAMs: Calibrating at the Right Granularity for World Action Models',
    authors: ['Jiacheng Zhou', 'Jinfan Lv', 'Ruixuan Li', 'Longtai Zhang', 'Yan Wang', 'Wenqiang Zhang', 'Lizhe Qi'],
    venue: 'AAAI', year: 2027,
    pdf: 'https://arxiv.org/pdf/2607.28405',
    project: 'https://quantwams.github.io/',
    code: 'https://github.com/Bit1Zhou/QuantWAMs',
    image: 'assets/papers/quantwams-locality.png',
    imageAlt: 'Side-by-side 30x30 channel-overlap IoU heatmaps between video and action blocks in QuantWAMs, contrasting sharp diagonal per-block locality in self_attn.o against uniform scatter in cross_attn.o.',
    summary: 'Aligns post-training quantization of world action models with model structure, closed-loop rollouts, and joint video–action objectives.',
    abstract: 'World Action Models (WAMs) jointly predict future observations and actions, but their iterative denoising and closed-loop execution make efficient deployment costly. Existing post-training quantization (PTQ) methods are poorly suited to WAMs because they rely on open-loop objectives, homogeneous model assumptions, and calibration distributions that do not reflect deployment. We present QuantWAMs, a PTQ framework that aligns quantization decisions with the calibration context defined by model structure, rollout distribution, and task objective. QuantWAMs introduces three strategies: shared-basis outlier calibration, which pools activation evidence only across coordinate-compatible modules; co-training-objective saliency, which computes empirical-Fisher scores from the joint video–action gradient and assigns weight precision at a calibration-stable layer granularity; and fixed-intervention rollout auditing, which revises denoising-step protection schedules using reachable closed-loop states without changing the precision budget. We evaluate QuantWAMs on Fast-WAM and LingBot-VA across RoboTwin 2.0, LIBERO, and real-robot manipulation with an AgiBot G2. Under a W4A4-dominant setting, the reported simulation means differ from FP16 by 0.2–0.7 percentage points. Real-robot trials further establish deployment feasibility on three manipulation tasks. For the targeted video and action blocks, QuantWAMs reduces peak weight-and-activation memory to about 29% of FP16 and provides 1.4–1.6× block-level speedups.',
    citationNote: 'The project currently provides the arXiv citation.',
    bibtex: `@misc{zhou2026quantwamscalibratingrightgranularity,
  title         = {{QuantWAMs}: Calibrating at the Right Granularity for World Action Models},
  author        = {Jiacheng Zhou and Jinfan Lv and Ruixuan Li and Longtai Zhang and Yan Wang and Wenqiang Zhang and Lizhe Qi},
  year          = {2026},
  eprint        = {2607.28405},
  archivePrefix = {arXiv},
  primaryClass  = {cs.AI},
  url           = {https://arxiv.org/abs/2607.28405}
}`
  },
  {
    id: 'aware',
    selected: true,
    title: 'AWARe: Mitigating Catastrophic Forgetting via Activation-Weighted Adaptive REtention',
    authors: ['Juncheng Liao', 'Jinfan Lv', 'Guoming Wang', 'Juepeng Zheng', 'Ling Xiao', 'Siliang Tang'],
    coFirstAuthors: 2,
    venue: 'EMNLP', year: 2026,
    note: 'Main Conference',
    pdf: 'https://arxiv.org/pdf/2608.11758',
    code: 'https://github.com/kaln27/AWARe',
    image: 'assets/papers/aware-saliency.png',
    imageAlt: 'Hexagonal heatmap of layer-wise activation saliency across key-projection rows (Layers 0–31) in AWARe, highlighting concentrated early-layer sensitivity and a mid-network sparsity trough.',
    summary: 'Mitigates catastrophic forgetting in multimodal fine-tuning by selectively freezing activation-critical parameters without changing model architecture.',
    abstract: 'Multimodal Large Language Models (MLLMs) exhibit strong generalization and reasoning abilities due to large-scale multimodal pre-training. However, fine-tuning these models on downstream tasks often leads to catastrophic forgetting, where newly learned task-specific knowledge degrades previously acquired capabilities. This issue arises because gradient updates for new tasks overwrite parameters critical to prior knowledge, limiting the practical deployment of MLLMs. To address this challenge, we propose Activation-Weighted Adaptive REtention (AWARe), a fine-tuning method that mitigates catastrophic forgetting by dynamically controlling parameter updates based on activation patterns. AWARe assigns activation-based importance scores to parameters, selectively freezing those essential for preserving prior capabilities while allowing less important parameters to adapt to new tasks. Importantly, AWARe operates without modifying model architectures, ensuring compatibility with existing inference engines. Extensive experiments demonstrate that AWARe effectively preserves upstream capabilities while achieving superior downstream performance compared to existing methods.',
    bibtex: `@inproceedings{liao-etal-2026-aware,
  title     = {{AWARe}: Mitigating Catastrophic Forgetting via Activation-Weighted Adaptive {RE}tention},
  author    = {Liao, Juncheng and Lv, Jinfan and Wang, Guoming and Zheng, Juepeng and Xiao, Ling and Tang, Siliang},
  booktitle = {Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing},
  year      = {2026},
  month     = oct,
  address   = {Budapest, Hungary},
  publisher = {Association for Computational Linguistics},
  pages     = {13928--13944},
  doi       = {10.18653/2026.emnlp-main.604},
  url       = {https://aclanthology.org/2026.emnlp-main.604/}
}`
  },
  {
    id: 'cip-opd',
    selected: true,
    status: 'under-review',
    title: 'When Should Multimodal Distillation Require Visual Evidence?',
    authorNote: 'First Author',
    venue: 'Under Review',
    summary: 'Studies when multimodal on-policy distillation should require visual evidence before reinforcement learning with verifiable rewards.'
  },
  {
    id: 'relayloop',
    selected: true,
    status: 'under-review',
    title: 'Refresh the Evidence, Reuse the Context: Sparse Re-Looping for Long-Context Looped Language Models',
    authorNote: 'First Author',
    venue: 'Under Review',
    summary: 'Reduces compute and memory overhead for long-context inference in looped language models.'
  },
  {
    id: 'pgf',
    selected: true,
    status: 'under-review',
    title: 'Glimpse Less, Draft More: Length-Invariant Visual Routing and Single-Pass Forking for Multimodal Speculative Decoding',
    authorNote: 'First Author',
    venue: 'Under Review',
    summary: 'Enables lossless multimodal speculative decoding over long visual contexts and sparse MoE backbones.'
  },
  {
    id: 'loopcontrol',
    selected: true,
    status: 'under-review',
    title: 'When the Loop Count Changes: Unlearning and Editing in Recurrent-Depth Language Models',
    authorNote: 'First Author',
    venue: 'Under Review',
    summary: 'Investigates depth-shift failures in unlearning and factual editing for recurrent-depth language models and how to stabilize them.'
  },
  {
    id: 'infofunnel',
    selected: true,
    status: 'under-review',
    title: 'From Diffusion to Lock-In: Disentangling Cross-Pass Attention Dynamics for Topology-Adaptive Looped VLM Compression',
    authorNote: 'First Author',
    venue: 'Under Review',
    summary: 'Analyzes cross-pass attention dynamics in looped vision-language models to guide training-free visual token compression.'
  }
];

// 教育经历按时间倒序排列，expected 表示预计毕业时间。
export const education = [
  {
    school: 'Fudan University',
    abbreviation: 'FDU',
    emblem: 'assets/education/fudan.png',
    degree: 'Master’s degree',
    start: '2025-09', end: '2028-06', expected: true
  },
  {
    school: 'Harbin Institute of Technology',
    abbreviation: 'HIT',
    emblem: 'assets/education/hit.png',
    degree: 'Bachelor’s degree',
    start: '2021-09', end: '2025-06'
  }
];

// 这三项留空时页面与导航会自动省略对应章节。
export const experience = [];
export const services = [];
export const openSource = [];
