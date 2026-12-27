# Jinfan Lv 的学术主页

[本地预览](http://127.0.0.1:4321/)

## 换设备继续编辑

在新设备上安装 Git、GitHub CLI 和 Node.js 24，用有权访问此私有仓库的账号登录 GitHub CLI。首次使用可运行 `gh auth login`。

```sh
gh repo clone Suzukitakeko/academic-homepage
cd academic-homepage
node dev.mjs
```

之后每次换设备，先在已有的仓库目录运行 `git pull --ff-only`。修改个人资料后，确认预览无误，再提交源码和生成的页面。

```sh
node build.mjs
git add profile.mjs index.html
git status
git commit -m "Update academic profile"
git push
```

如果还改了样式、脚本或图片，在提交前用 `git add` 一并加入对应文件。

## 本地调试

在项目目录里运行以下命令。本机已用 Node.js 24 验证，项目无需安装 npm 依赖。

```sh
node dev.mjs
```

预览服务只监听 `127.0.0.1`。保存资料、样式或脚本后，浏览器会自动刷新。按 `Ctrl+C` 停止。端口被占用时可以运行 `PORT=4322 node dev.mjs`。

单独运行 `node build.mjs` 可重新生成 `index.html`。生成后的 HTML、`main.js`、`style.css` 与 `assets/` 可离线使用。外部网站只在点击链接时访问。构建和预览命令均不推送代码，也不部署网站。

## 更新资料

编辑 [profile.mjs](profile.mjs) 并保存。直接修改生成的 HTML 会在下次构建时被覆盖。

| 位置 | 用途 |
| --- | --- |
| `profile` | 姓名、学校、简介、联系方式、头像、插图和页脚更新时间 |
| `news` | 只收录论文录用、正式发表等重要学术成果，按时间倒序排列 |
| `publications` | 论文条目和 BibTeX，简历同步读取 |
| `education` | 教育经历，`degree` 填写学位，`emblem` 填写校徽图片路径，起止月份用 `YYYY-MM`。毕业后可去掉 `expected: true`，主页和简历会同步更新 |
| `openSource` | 开源项目及贡献 |
| `experience`、`services` | 经历、学术服务。数组为空时自动隐藏栏目与导航 |

`profile.cv` 留空时，侧栏提供从现有资料生成的简历，可打印或存成 PDF。若有正式简历，把文件放进 `assets/` 并将 `cv` 设为 `'assets/cv.pdf'`。

## 添加论文

在 `publications` 数组开头插入一条记录，按实际情况填写。作者按原文顺序排列。与英文署名一致的作者会自动加粗。

主页和简历会把本人第一作者和共同第一作者的论文放在最前面，其余论文排在后面。两组各自按年份从新到旧排列，同年按数组中的顺序显示。

```js
{
  id: 'paper-short-name',
  selected: true,
  title: '论文英文标题',
  authors: ['Jinfan Lv', '合作者'],
  venue: '会议简称',
  year: 2027,
  conference: '会议全称',
  pdf: '',
  code: '',
  project: '',
  image: '',
  abstract: 'English summary',
  bibtex: ''
},
```

- `id` 使用唯一的英文短名。例如 `omnikey` 对应动态中的 `[OmniKey](#omnikey)`，也可以用作直达地址的结尾。
- `selected: true` 表示代表作。加入非代表作后，标题右边会出现全部论文与代表作的切换按钮。
- `coFirstAuthors: 2` 表示前两位作者为共同第一作者。主页和简历会显示上标星号和「* Equal contribution」说明，BibTeX 中保留原始署名。
- 只填写已经公开的资源。没有链接或配图时可省略对应字段。图片放在 `assets/papers/`，并把相对路径填入 `image`。
- `bibtex` 可用反引号包住完整的多行引用。缺省时仅生成基础会议条目。`citationNote` 可注明暂用版本。
- 保存后通过 [论文区](http://127.0.0.1:4321/#publications) 检查标题、顺序和链接。正文、导航和资源按钮的文案在 `build.mjs` 中，交互在 `main.js` 中。

## 资料与配图来源

Education 中的蓝色校徽取自[复旦大学标识下载页](https://www.fudan.edu.cn/fdbsxz/list.htm)和[哈尔滨工业大学学校标志页](https://www.hit.edu.cn/11544/list.htm)。两份原图保存在 `assets/education/`。复旦的 `01校徽原稿.png` 同时包含蓝、红两版，页面用 CSS 展示左上角的蓝色校徽。

个人资料参考 [Google Scholar](https://scholar.google.com/citations?user=xsVSSlkAAAAJ) 和 [GitHub](https://github.com/Suzukitakeko)。头像是本人提供的照片，主页用 CSS 取景。[光华楼插图说明](ARTWORK.md) 记录了两张水彩插图的生成方式和提示词。

| 工作 | 资料来源与引用版本 |
| --- | --- |
| OmniKey | [官方仓库](https://github.com/Suzukitakeko/OmniKey) 和[合作者的论文列表](https://faculty.ecnu.edu.cn/_s37/wy2/main.psp)记录了 AAAI 2027 录用信息。引用为暂用条目，待正式出版后更新 |
| QuantWAMs | [Scholar](https://scholar.google.com/citations?user=xsVSSlkAAAAJ) 标注 AAAI 2027，作者和引用依照[项目提供的 BibTeX](https://quantwams.github.io/#citation) 与 [arXiv 元数据](https://arxiv.org/abs/2607.28405) |
| AWARe | 作者拼写、页码、会议与 DOI 采用 [ACL Anthology 正式记录](https://aclanthology.org/2026.emnlp-main.604/) |
| 开源贡献 | [Daily-Omni 合并记录](https://github.com/Lliar-liar/Daily-Omni/pull/3) |
| 动态日期 | [AAAI 2027 录用通知日程](https://aaai.org/conference/aaai/aaai-27/) 和 [EMNLP 2026 主会论文集出版记录](https://aclanthology.org/2026.emnlp-main.604/) |

论文列表默认采用纯文字排版。三张备用配图保存在本地，页面不会加载，来源和授权见下表。

| 图片 | 来源 | 授权文本 |
| --- | --- | --- |
| `omnikey.jpg` | [OmniKey Contributors, 2026](https://github.com/Suzukitakeko/OmniKey/blob/main/assets/demo_act3_flow.jpg) | [MIT](assets/papers/omnikey-LICENSE.txt) |
| `quantwams.png` | [Jiacheng Zhou 等，QuantWAMs](https://github.com/Bit1Zhou/QuantWAMs/blob/main/assets/pipeline.png) | [Apache 2.0](assets/papers/quantwams-LICENSE.txt) |
| `aware.png` | [Juncheng Liao 等，AWARe](https://github.com/kaln27/AWARe/blob/main/assets/Method.png) | [CC BY 4.0](assets/papers/aware-LICENSE.txt) |

版式参考 [Minimal Mistakes](https://mademistakes.com/work/jekyll-themes/minimal-mistakes/) 与 [Xuyang Liu 的学术主页](https://xuyang-liu16.github.io/)。本地字体来自 Fontsource 的 [Inter](assets/fonts/inter-LICENSE.txt) 与 [Source Serif 4](assets/fonts/source-serif-4-LICENSE.txt)。
