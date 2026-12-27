// 简介和动态支持 **加粗** 和 [文字](链接)。用 (email) 可自动引用下方邮箱。
export const profile = {
  updated: '2026-12',
  name: 'Jinfan Lv',
  portrait: 'assets/jinfan-lv.webp',
  // 只控制页面上的取景。换用方形头像时删除 portraitFrame 即可。
  portraitFrame: { width: 900, x: 49.3, y: 57.1 },
  role: '',
  institution: 'Fudan University',
  location: 'Shanghai, China',
  email: 'jflv25@m.fudan.edu.cn',
  scholar: 'https://scholar.google.com/citations?user=xsVSSlkAAAAJ',
  github: 'https://github.com/Suzukitakeko',
  orcid: '',
  cv: '', // 填入 PDF 路径或网址可替代自动排版的简历。
  bio: [
    'I’m **Jinfan Lv**. I work on **Efficient AI** at [Fudan University](https://www.fudan.edu.cn/en/) in Shanghai, with a focus on training and inference for foundation models.',
    'I study which audio and video tokens a model needs to keep, how to quantize world action models, and how to fine-tune multimodal models without losing prior knowledge.',
    'For research inquiries, reach me at [email](email).'
  ]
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
    code: 'https://github.com/Suzukitakeko/OmniKey',
    abstract: 'OmniKey changes when an omni-modal model discards audio and video tokens. It first removes local duplicates, then uses cross-modal alignment to guide pruning, and finally drops the remaining audiovisual tokens in later layers. On Qwen2.5-Omni-7B, a 25% token budget retained 97.87% of the original accuracy across WorldSense, Daily-Omni and AVUT without additional training.',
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
    abstract: 'QuantWAMs calibrates a world action model after training. It uses the model’s structure, joint video and action gradients, and states visited during closed-loop execution to decide where to retain higher precision. In the evaluated video and action blocks, peak weight and activation memory fell to about 29% of the FP16 baseline.',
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
    abstract: 'Fine-tuning a multimodal model on a new task can erase capabilities it acquired earlier. AWARe scores parameters using activation patterns and freezes the most important ones. The remaining weights can adapt to the new task without changing the model architecture or its inference pipeline.',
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
