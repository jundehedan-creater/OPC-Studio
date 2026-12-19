# OPC / Studio 3.0

**一个人，能否拥有一支完整的 AI 团队？**

OPC / Studio 是一款由 TRAE 统筹的多智能体协作工作台。用户设定方向，Hermes 组织本机工具执行，TRAE 核对交付物。决定由人作出，交付后能从报告回到当时的工作现场。

[在线体验](https://opc-research-studio-20261206.netlify.app/)　[发布短片](https://opc-research-studio-20261206.netlify.app/film.html)　[下载 V3.0](https://github.com/jundehedan-creater/OPC-Studio/releases/tag/v3.0.0)　[English](README_EN.md)

## 先看一个真实决定

新生课应该把便宜 4 元的测试版列入主表吗？在公开版切换「纳入主表」和「仅列附录」，再点击「你的决定」。同一组虚构的价格，两次真实任务，分别用时 2 分 41 秒和 2 分 14 秒。每次保留 17 条脱敏事件。按 1、2 切换案例，F 全屏，G 进入云端概念预演。

## 选择使用方式

| 目的 | 从哪里开始 | 需要什么 |
| --- | --- | --- |
| 评审或分享 | 解压 Showcase 包，双击 index.html | 现代浏览器，无需账号 |
| 本机工作台 | 解压 Developer 包，双击根目录 Start-OPC.cmd | Windows x64，Python 3.12，首次联网安装 Python 依赖 |
| 从源码构建 | 在根目录执行下方指令 | 另需 Node.js 22.12+ 和 npm，发布构建使用 Node 24 |
| 派发真实任务 | 先阅读 [Agent 接入手册](docs/INTEGRATIONS.md) | 自备客户端、会话、权限及服务账号，可能产生费用 |

请在用户可写的短路径解压。工作台默认仅监听 127.0.0.1，任务 API 使用 8787，独立界面使用 8794。首次使用请从启动器打开带一次性认证的页面。若此前有另一份工程占用这些端口，请先关闭旧实例或只使用离线体验。

~~~powershell
# Windows PowerShell，在解压后的项目根目录运行
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\setup.ps1 -Build -Mcp
.\Start-OPC.cmd
~~~

也可以分别使用 -Build 重建前端、-Mcp 准备独立 MCP 环境、-Start 启动本机服务、-OpenBrowser 打开工作台。多版本 Python 环境可追加 -Python 指向 3.12 的 python.exe。首次安装服务依赖与 MCP 依赖分别写入 work/agui-venv 和 work/mcp-venv。日常使用无需重新构建。源码构建会更新 studio-v3/dist 和 studio-v3/Showcase，使用本仓库内的上游组件及 npm 锁文件。

启动器不会自动安装或登录第三方 Agent，也不会自动创建付费任务。未配置 TRAE 时可以先打开「决策回溯」或组建团队。公开站点与离线包不会操作本机任务库。

## 系统架构

~~~mermaid
flowchart TB
    User["用户 · 目标与关键决定"] --> Studio["Studio · 团队 / 三维协作 / 回看"]
    Studio <--> Gateway["本机网关 · 8794"]
    Gateway <--> API["Python 任务服务 · 8787"]
    API <--> Data[("SQLite / 事件 / 产物摘要")]
    API -->|显式派发| Extension["TRAE 直派扩展"]
    Extension --> TRAE
    TRAE <-->|MCP 签收和验收| API
    TRAE -->|会话桥接| Hermes
    Hermes --> Codex
    Hermes --> CLI["Claude Code / OpenCode 文本适配器"]
    TRAE -->|用户授权| Grok["可选 Grok Bot Webhook"]
    Gateway -->|单独确认交接| Grok
~~~

[任务流程、数据边界与扩展方式](docs/ARCHITECTURE.md)　[配置 TRAE、Hermes、专业成员及 Grok Bot](docs/INTEGRATIONS.md)

## 工程地图

| 目录 | 作用 |
| --- | --- |
| studio-v3/app | 可独立构建的 React、Three.js 前端、主题与依赖锁 |
| studio-v3/dist、Showcase | 本机预构建界面、脱敏离线体验 |
| opc_workbench | Python 服务、调度、SQLite 状态、AG-UI、MCP 和回执检查 |
| extensions/trae-dispatch | 显式派发扩展及打包脚本 |
| bridges、studio-v3/adapters | Hermes 与 Grok Bot 桥接、文本和交接适配器 |
| config、scripts | 依赖、配置示例、后端启动与运行时检查 |

## 当前边界

选型实录包含 TRAE、Hermes、Codex 和真实人工答复。Claude Code、OpenCode 此前分别完成了独立文本核验。公开桥接支持用户提供的 HTTPS Webhook 和人工导入回执。手机助手用于整理和手动转交任务。关机后自动续做及完全独立的手机交付仍为影片展示的设计方向。Grok Build 为预留角色。

## 来源与许可

前端采用 CopilotKit/OpenBot 提交 cdd8c3869fed377fefb413fc7aa6cbb735e97579 中工作台实际使用的组件与主题，保留 [原许可](studio-v3/LICENSE)。团队标识、字体及其他依赖的许可见 [第三方说明](studio-v3/dist/THIRD-PARTY-NOTICES.txt) 与 licenses 目录。第三方许可仅适用于相应素材与代码。

个人登录信息、工作单原件、客户端缓存、服务密钥、运行数据库与宣传片母版均不在开发包内。请勿提交 work、outputs、私有配置或会话记录。
