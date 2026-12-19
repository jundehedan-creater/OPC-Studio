# Agent 接入手册

[首页](../README.md)　[系统工作流](ARCHITECTURE.md)

以下路径均相对解压后的工程根目录。先在 Windows x64 安装 Python 3.12，开发构建另装 Node 22.12+ 和 npm。请在短路径、可写目录运行。各 Agent 使用接入者自己的客户端、会话和额度。

## 1　准备工作台与 MCP

~~~powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\setup.ps1 -Mcp
.\Start-OPC.cmd
~~~

脚本生成 work/trae-mcp.local.json，包含绝对路径。请核对后将需要的服务器项合并到 TRAE 的 MCP 配置中，保留已有内容。初次仅启用 opc-workbench 即可。MCP 配置通过标准输入输出连接，用户数据和登录凭据均留在个人环境中。

用 workbench_connection_status 检查连接。任务服务默认 8787，界面 8794。需要直派时请按照 [扩展文档](../extensions/trae-dispatch/README.md) 设置可信工作区和项目路径。可从 Release 下载 VSIX 或从根目录运行 node extensions/trae-dispatch/scripts/package.js 自行打包。扩展只允许已适配的 TRAE 客户端。若版本暂不支持，可在 TRAE 会话中明确指定任务编号，通过 claim_workbench_task 领取排队任务。请先核对原任务状态，避免重复提交。

## 2　Hermes 本机会话

1. 使用带 gateway ensure 和 chat --resume 功能的 Hermes CLI，先在客户端创建自己允许工作台接入的会话。Windows 默认检查当前用户的 Microsoft/WindowsApps/hermes.exe。安装到其他位置时给 MCP 进程设置 OPC_HERMES_EXE，值为可执行文件绝对路径。
2. 将 config/sessions.example.json 复制到 work/hermes-bridge-state/sessions.json，创建缺失的父目录。将占位值替换成自己实际的会话 ID。别名 codex 指向负责调度本机专业成员的 Hermes 会话。不同别名请绑定不同会话。
3. 启用 hermes_bridge 并重启该 MCP 服务。用 list_hermes_sessions 查看已登记别名。在自己的 Hermes 环境中配置要调用的 CLI、工程访问权限及审批策略。默认不会自动执行 CLI 核验。

| 方法 | 用途 |
| --- | --- |
| list_hermes_sessions | 列出已配置的别名 |
| submit_hermes_task | 提供 session_alias、唯一 task_id 和 prompt |
| get_hermes_task / wait_hermes_task | 读取状态或在短时间内等待 |

单一会话的桥接任务串行。queued 和 running 仅表示进度。失败时先检查客户端和 work/hermes-bridge-state 中对应任务的本地状态。不要公开日志、会话 ID 或提示词。更换会话前先结束在途任务。

## 3　Codex、Claude Code 和 OpenCode

Codex 由 Hermes 在受信任的会话中运行。准备好自己的 Codex CLI 并确保 Hermes 的进程环境能够找到它。

Claude Code 和 OpenCode 的内置适配器仅分析授权文本。完成客户端安装与登录后，先核实当前账号、服务商和费用。命令行需提供 claude.exe 或 opencode.exe，或安装在用户 npm 目录下的相应原生程序。如仅通过批处理设置环境，可在 work/studio-v30/launchers.json 中使用下方结构，删除不用的项。

~~~json
{
  "claude_code": "C:/your-tools/claude.cmd",
  "opencode": "C:/your-tools/opencode.bat"
}
~~~

程序仅读取受支持的字面量 set 赋值。Claude Code 可使用对应的 ANTHROPIC 凭据、服务地址及模型设置，OpenCode 示例支持 DEEPSEEK_API_KEY，具体允许字段以 worker.py 的 ALLOWED 为准。不要在模板中放密钥。

下列示例会向当前服务商发送一条虚构问题，可能产生费用。仅在确认授权后执行。要核验另一位成员，请替换成员 ID 和唯一编号。

~~~powershell
$OutputEncoding = [Text.UTF8Encoding]::new($false)
'Compare A at 20 and B at 24. Which costs less?' | work\agui-venv\Scripts\python.exe studio-v3\adapters\worker.py claude_code --task example-review-001 --enable-on-success
~~~

核对成功回执后，在任务服务下次启动时加载登记。已运行的旧实例不会自动重载，可在无任务时重启系统后重新打开工作台。日常执行由 Hermes 使用真实工作单编号，不加启用选项。同一编号与输入重复调用复用原回执。成功登记要求成员、编号和返回摘要原文一致。

## 4　Grok Bot 云端交接

本桥接适用于接受 HTTPS POST、Bearer 令牌和约定 JSON 的 Routine Webhook。需要自己有权使用的端点和令牌。没有相应接口时，使用手机助手手动转发。

1. 把 config/connection.example.json 复制到 work/grok-bridge-state/connection.json，填写自己的 agent_id 和经核对的 webhook_url。连接文件也应视为私有数据。
2. 通过本机凭据管理方式向需要使用云端的进程提供 OPC_GROK_TOKEN 环境变量。工作台的交接入口需要启动器进程继承该变量，TRAE 的 grok_bridge 则需要 MCP 子进程继承。不要在仓库、截图、任务描述或客户端共享模板中保存令牌。
3. 为 Bot 配置返回协议。保留请求中的 task_id 和 bridge_nonce，按照 result_contract 在回复中输出单个 JSON 对象。status 允许 completed、failed 或 needs_approval。summary 必须为非空字符串。可另附字符串数组 artifacts 与 failed_checks。
4. 仅在核对发送内容后提交。将指定 Bot 的原始 JSON 回复保存为 UTF-8 文件 work/grok-bridge-state/inbox/交接编号.json，其中交接编号换成真实 task_id。查询时按编号和随机标记核对。需要确认时在原 Bot 会话答复，再用新回执更新该文件并查询。
5. 使用 grok_bot_connection_status、submit_grok_task、get_grok_task 或 wait_grok_task。accepted 只表示 Webhook 接收，delivery_unknown 请先查看对话，避免重复派发。人工导入的回执仍需核验文件和结果。

公开版不读取桌面客户端凭据或聊天缓存。交接会创建独立记录，不会在关机后自动迁移本机进程。云端调用需要网络，可能产生独立费用。

## 5　排查

| 现象 | 首先检查 |
| --- | --- |
| 入口无法打开 | 解压路径、Python 版本、端口占用，随后从 Start-OPC.cmd 再次进入 |
| 可以排队但未签收 | TRAE 本机 MCP、扩展兼容性及受信任工作区 |
| 组建团队后没有执行 | 模板只生成草稿，只有允许清单、后端登记和上级链都满足才允许派工 |
| 云端未就绪 | 令牌继承、配置路径、桥接脚本完整性。修改桥接源码后需同步 gateway30.py 内的文件摘要 |
| 第三方账号或模型不可用 | 回到对应客户端核对登录和额度。请先核对已发出的工作单 |
