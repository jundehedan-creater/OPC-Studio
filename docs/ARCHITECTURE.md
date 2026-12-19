# 从目标到交付

[返回首页](../README.md)　[接入指南](INTEGRATIONS.md)

## 一张工作单如何运行

~~~mermaid
sequenceDiagram
    actor U as 用户
    participant S as 本机工作台
    participant T as TRAE
    participant H as Hermes
    participant W as 专业成员
    U->>S: 输入目标、预算和确认策略
    S->>T: 用户显式派发指定任务编号
    T->>S: MCP 签收并取得任务租约
    T->>S: 建立工作单，记录父单和依赖
    T->>H: 在指定会话分配工作
    H->>W: 授权输入与工作单编号
    W-->>H: 回执与证据
    H-->>T: 汇总与待决事项
    T->>S: 登记实际执行结果
    opt 需要用户判断
        T->>S: 创建问题并等待
        S->>U: 展示选择依据
        U->>S: 给出答复
        S-->>T: 返回同一问题的真实答复
    end
    T->>S: 登记原件，提交验收检查
    S-->>U: 报告、交付摘要及历史回看
~~~

## 各组件如何分工

1. 本机网关由 studio-v3/gateway30.py 启动。默认使用独立会话，浏览器凭一次性入口登录。后端访问令牌保存在 work/backend，不写入前端资源。
2. opc_workbench/server.py 与 store.py 处理任务、事件、租约、工作单、人工答复和交付登记。任务、用户答复和工作单状态保存在 SQLite 中。输出文件保存在 outputs。
3. 直派扩展处理显式请求。收到扩展心跳、提交给客户端、TRAE 按编号领取是不同事件。MCP 协调者负责创建工作单和调用下游。只启动后端不会唤醒 Agent。
4. parent_id 表示汇报关系，depends_on 表示必须先完成的前置工作。工作单启动消耗并发额度，delivery_unknown 需要先人工核查。已知失败的重做通过 rework_of 关联原单。
5. Studio 按事件驱动三维显示。回放压缩部分等待时间。公开案例位于 studio-v3/app/src/opc-studio/cases.json，含两组脱敏报告节选与事件，不含登录信息。自建任务需要报告、问题编号和答复等证据能互相对应才能展示关联。文件摘要只用于识别内容版本。

## 扩展一位成员

以添加只读文本复核成员为例。

- 在 opc_workbench/presets.py 登记稳定 ID、职责与上级，未验证时保留 not_integrated。同步前端 src/lib/opc/config.ts、src/opc-studio/teams.ts 和岗位名称映射。画布上的自定义角色默认仅保存元数据。
- 在 studio-v3/adapters 下编写受信任的固定调用逻辑。禁止把前端可编辑字段当成 shell 命令执行。限制输入大小、超时、可用工具和可访问路径。
- 参考 worker.py，以成员 ID 和工作单 ID 为键持久化输入摘要和状态。明确区分成功、失败与投递未确认。为该成员补充成功校验，再启用真实派工。当前两个文本成员由 opc_workbench/text_receipts.py 读取本地验证证据。
- 在 TRAE 的执行安排里写明调用人、允许的资料和验收条件。验证没有回执时无法报告成功。修改后重建界面，并在无在途任务时重新启动本机服务。

## 离线验证

在项目根目录执行以下指令。检查会临时绑定回环端口，使用新建数据库和虚构的回执，不调用收费服务。

~~~powershell
work\agui-venv\Scripts\python.exe -B scripts\check-release.py
~~~

## 生成静态站点

~~~powershell
work\agui-venv\Scripts\python.exe studio-v3\public_site.py site.zip
~~~

需要影片入口时追加 --film 和自备 MP4 文件路径。发布范围限于导出的静态文件。不要对外开放本机 API、登录入口、工作目录和任务库。
