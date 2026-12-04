# Agent Skills Hub 中文说明

面向设计、文档、开发与日常工作的 Agent Skills 合集。先找到适合任务的技能，再看清输入、依赖和交付方式，选少量实际使用。

[English](README.md) · [安装教程](docs/agent-skills-tutorial.md) · [完整资源目录](docs/agent-skills-directory.md) · [来源与许可](THIRD_PARTY_NOTICES.md)

## 这个 Agent Skills 合集有什么

- **24 个完整可下载的 Skill 文件夹**：包含指令、配套脚本或参考资料，以及对应许可。
- **1,347 条站外资源索引**：按来源分为 90 类，其中 754 条直接链接 GitHub，其余指向外部发现页面。条目可能是一组技能或一个工具，不能当成 1,311 个独立安装包。
- **英文详细教程与工作流示例**：说明如何下载、放入项目、调用、检查结果和排查问题。
- **固定来源版本和文件校验记录**：方便核对收录的文件来自哪个版本。

这次收录的是站外公开资源，没有加入 VibePaper 站内私有 Skill、本机个人 Skill 或平台内部指令。完整技能文件已核对复制完整性、许可和文件哈希；尚未逐个在 Agent 中执行测试。站外索引也不表示所有项目都经过实测。

新增：[AGNT 清单上游核对](docs/agnt-skill-source-review.md)。核对了 100 个主题所引用的 45 个 GitHub 项目，新增 9 个完整技能包，涵盖内容生产、内容规划、SEO 检查、品牌规范和 HTML 演示等。外链条数不等于新增技能包数量。

## 按任务选择 Agent Skills

| 你想做什么 | 可以先看 |
| --- | --- |
| 做网页、改界面视觉 | [frontend-design](skills/frontend-design) |
| 做海报与静态视觉 | [canvas-design](skills/canvas-design) |
| 做生成艺术或 GIF | [algorithmic-art](skills/algorithmic-art)、[slack-gif-creator](skills/slack-gif-creator) |
| 统一文档、网页或演示主题 | [theme-factory](skills/theme-factory) |
| 制作 Word、PDF、PPT、Excel | [docx](skills/docx)、[pdf](skills/pdf)、[pptx](skills/pptx)、[xlsx](skills/xlsx) |
| 写内部汇报与沟通稿 | [internal-comms](skills/internal-comms) |
| 编写或改进 Skill | [skill-creator](skills/skill-creator) |
| 开发 MCP 集成 | [mcp-builder](skills/mcp-builder) |
| 测试本地网页 | [webapp-testing](skills/webapp-testing) |
| 改进 Playwright 测试 | [playwright-best-practices](skills/playwright-best-practices) |
| 做内容规划与文章 | [content-strategy](skills/content-strategy)、[content-production](skills/content-production) |
| 做 SEO 与品牌检查 | [seo-audit](skills/seo-audit)、[brand-guidelines](skills/brand-guidelines) |
| 做 HTML 演示文稿 | [frontend-slides](skills/frontend-slides) |
| 找 SEO、营销、视频、数据库等技能 | [站外目录](docs/agent-skills-directory.md)，用浏览器查找关键词 |

## 从 GitHub 安装 Agent Skill

1. 在仓库首页点击 **Code → Download ZIP**，下载并解压。
2. 打开 `skills`，挑一个文件夹，例如 `frontend-design`。
3. 阅读里面的 `SKILL.md`，确认用途、工具依赖和许可。
4. 将**整个文件夹**复制到自己的项目，Claude Code 的项目路径为 `.claude/skills/frontend-design/`。
5. 确认最终文件位置是 `.claude/skills/frontend-design/SKILL.md`，没有多嵌套一层文件夹。
6. 在该项目打开 Claude Code，用 `/frontend-design` 加上具体任务开始试用。

Windows 用户可使用仓库附带的 PowerShell 脚本完成第 4 步。先在终端进入解压后的本仓库目录，再运行：

```powershell
./scripts/install-skill.ps1 -Skill frontend-design -ProjectPath 'C:/Projects/my-site'
```

请把示例项目路径换成自己**已经存在**的项目目录。脚本拒绝覆盖已有的同名技能，也不会安装第三方依赖。macOS / Linux 用户按上面的目录结构手动复制即可。

Skill 是给 Agent 使用的方法与材料。安装 Skill 不会自动获得出图、视频生成、浏览器或付费 API 的能力；涉及这些工具时，需要另外准备运行环境。

## 使用 Agent Skills 时保留哪些文件

复制整个技能文件夹，保留其中的 `LICENSE`、`NOTICE` 及字体许可等文件。仓库自己编写的说明和工具采用根目录 MIT 许可；具体 Skill 按各自许可使用，不能把整个仓库都理解成同一个许可。

详细来源和版本见 [sources](docs/sources.md)。目录是选型入口，工具和服务的收费、支持平台及当前状态请以原项目为准。
