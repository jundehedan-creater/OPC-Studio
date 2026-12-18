# OPC Workbench Dispatch 0.1.2

本地 TRAE 扩展：只处理用户在工作台显式点击“派发”形成的持久 outbox。普通排队任务不会自动送入 Agent。空闲只有本机 SSE/心跳连接，没有 Agent 消息或定时模型调用。它不操作鼠标、键盘、通知设置或旧的自动化任务。

## 安装与启用

构建包位于 `dist/opc-trae-dispatch-0.1.2.vsix`。安装包本身默认禁用；只在打开的、已经由用户信任的单一工程目录与下列 `projectRoot` 完全相符时启动。在本工程 `.vscode/settings.json` 合并以下两个字段，勿覆盖其他设置：

```json
{
  "opcWorkbenchDispatch.enabled": true,
  "opcWorkbenchDispatch.projectRoot": "<YOUR_PROJECT>"
}
```

扩展 ID：`opc-workbench.opc-trae-dispatch`。可以用现有 TRAE 的官方 CLI `--install-extension` 安装 VSIX，再用 `--new-window` 打开该工程；本目录的打包脚本不会安装或启动应用。项目/工具权限必须由用户自行核对，本扩展不更改信任或审批设置。

必要条件：本工程后端在 `127.0.0.1:8787` 运行，已有 `work/backend/server-token.txt`；TRAE 已登录并能使用 `opc-workbench` MCP。令牌仅由本机扩展进程读取用于固定回环 HTTP 认证，不发往模型、不写日志，也不存进源码或 VSIX。没有其他网络端点、重定向、外部依赖或远程监听。

## 真实送达与防重复

后端 `requested → reserved → sending` 持久记录后，扩展仅在 `invoke_allowed === true` 时调用一次原生命令。持久本机 journal 也先记录 public dispatch/attempt 编号；journal 不保存凭据。返回 sessionId 只登记 `submitted`；只有同一任务真实通过工作台 MCP 签收，后端才标为 `acknowledged`。

命令超时、失败或响应丢失均按投递不明停止，不自动重发。重连只恢复输运并核对显式 outbox；旧 `reserved/sending/submitted/unknown` 由后端阻止二次发送。TRAE 忙时不占有派发条目，仅在有待派发请求时每5秒检查本地 idle 状态；该状态检查不调用模型。

## 内部接口兼容边界

原 TRAE CN 3.4.28 的内置 `extensions/byted-solo.builtin-mcp/dist/record-replay/chat-controller.js` 使用 `icube.chat.sendToAgentNonBlocking`，参数为 inputs 数组及 `{newSession, modelName, agentName}`。实际模块的 `parseInputs` 函数明确支持 `typeof input === "string"`，因此本扩展发送一条短字符串，不伪造输入对象。提示仅包含任务编号与目录；任务全文随后经 MCP 读取，不携带服务令牌、任务租约或用户任务原文。

此命令为 **internal**，不是稳定公开 API。本扩展固定检查 `node_modules/@byted-icube/ai-modules-chat/dist/index.mjs` 的 SHA256：

`d09ede43d25ea51d421544663726c3a23b9a33f1503409cc2fb4c74ea4c8abf3`

并检查原生发送命令和 `icube.chat.getWindowTaskState` 的注册。若命令枚举遗漏，发送命令仅以空 inputs 数组探测，必须精确返回本机固定 handler 的 `no inputs provided` 才确认可调用；该 handler 在登录、打开视图、创建会话和发消息之前立即拒绝空输入。idle 仅调用只读状态探测。其他错误仍视为不可用；最多60秒有界等待惰性注册。布尔诊断写本工程 `work/verification/dispatch-extension-capabilities.json`，无命令列表、凭据或用户任务。指纹变化或命令缺失时关闭派发，绝不降级为模拟键盘。2026-12-18 核对 TRAE CN 3.4.30 的字符串数组输入、新会话请求、空输入提前拒绝、sessionId 回执及布尔 idle 状态后加入第二个精确指纹 `515a90ede73c54e30d1c31c544ae5e07361585ee1eac854db14501c39ab63835`。版本名本身不能启用派发。VSCode API 版本 `1.107.1` 与 TRAE 产品版本是不同概念。

## 验证与状态

运行 `node test/core.test.js`：隔离测试覆盖单次提交、忙时不发送、未知状态不重试、启动许可/持久 journal、目标编号与凭据隔离及无副作用命令注册探测。测试使用 mock vscode，不调用真实 Agent。`node scripts/package.js` 以 Node 标准库生成 VSIX，无 npm 依赖。打包结果的 SHA256 与清单写入同名 `.json`；这不等于实际 TRAE 端到端验证。

工作台 `/v1/dispatch/status` 的扩展心跳是扩展报告，不能当作 Agent 签收。仅手动执行命令“OPC 工作台：查看派发连接状态”时显示提示；普通空闲、心跳、重连没有弹窗。出现未知状态时先核对原任务；不要重新点击派发或换任务编号掩盖原在途执行。
