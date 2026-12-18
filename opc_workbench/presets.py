"""Editable orchestration presets, not promises about any model's internal reasoning."""
from copy import deepcopy
from .text_receipts import registered


AGENTS = [
    {"id": "trae", "name": "TRAE", "role": "chief_of_staff", "parent": None,
     "integration": "verified_workbench_mcp", "availability": "unknown"},
    {"id": "hermes", "name": "Hermes", "role": "local_manager", "parent": "trae",
     "integration": "previously_verified_shared_session", "availability": "unknown"},
    {"id": "grok_bot", "name": "Grok Bot", "role": "cloud_manager", "parent": "trae",
     "integration": "previously_verified_webhook_experimental_result_cache", "availability": "unknown"},
    {"id": "codex", "name": "Codex", "role": "worker", "parent": "hermes",
     "integration": "previously_verified_via_hermes", "availability": "unknown"},
    {"id": "claude_code", "name": "Claude Code", "role": "worker", "parent": "hermes",
     "integration": "not_integrated", "availability": "unknown"},
    {"id": "opencode", "name": "OpenCode", "role": "worker", "parent": "hermes",
     "integration": "not_integrated", "availability": "unknown"},
    {"id": "grok_build", "name": "Grok Build", "role": "worker", "parent": "grok_bot",
     "integration": "not_integrated", "availability": "unknown"},
]
for agent in AGENTS:
    if registered(agent["id"]):
        agent["integration"] = "verified_local_text_cli"
AGENT_IDS = {agent["id"] for agent in AGENTS}
INTEGRATED_IDS = {agent["id"] for agent in AGENTS if agent["integration"] != "not_integrated"}
LEVELS = ("low", "medium", "high", "max", "ultra")


def presets() -> dict:
    rows = [
        ("low", "TRAE 优先独立完成；仅在用户允许的范围内委派必要工作。",
         "直接解决当前目标，完成必要检查；大型任务优先收缩首轮交付范围。",
         "仅在目标不清、发生阻塞或超出约定范围时请求用户判断。", "on_request", 1, 4, 0),
        ("medium", "TRAE 组织简短规划，按需委派专业工作并整合交付。",
         "检查主要要求、来源与可用性，针对关键缺口作必要修订。",
         "目标不清、范围变化或存在关键分歧时请求用户判断。", "on_request", 2, 8, 1),
        ("high", "TRAE 明确拆解任务，按需要安排独立复核。",
         "验证关键事实与功能，将发现的问题带证据退回修改。",
         "关键方向发生变化时确认；其余步骤按已约定目标推进。", "on_request", 3, 16, 2),
        ("max", "TRAE 组织方案比较与阶段验收，集中资源解决薄弱环节。",
         "比较有意义的替代方案，检查分歧，保留决策和验证依据。",
         "关键方案选择与最终定稿前请用户确认。", "key_checkpoints", 4, 24, 3),
        ("ultra", "TRAE 澄清定位、制定评价标准并整合终稿；按需安排专项 Agent 独立审阅。",
         "深入检查关键主张，比较替代方案，核对事实依据并验证交付质量。",
         "确认目标受众和关键主张后再定稿；具体确认点可由用户修改。", "key_checkpoints", 4, 32, 4),
    ]
    return {
        level: {"thinking_level": level, "label": "思考强度", "defaults": {
            "execution_arrangement": arrangement, "focus": focus,
            "human_checkpoints": checkpoints, "human_mode": human_mode,
            "allowed_agents": ["trae"] if level == "low" else ["trae", "hermes", "grok_bot", "codex"],
            "budget": {"max_parallel": parallel, "max_work_orders": orders, "max_rework_rounds": rounds},
        }} for level, arrangement, focus, checkpoints, human_mode, parallel, orders, rounds in rows
    }


class ApiError(Exception):
    def __init__(self, status: int, code: str, message: str):
        super().__init__(message)
        self.status, self.code, self.message = status, code, message


def require(condition, message: str, code="invalid_request", status=400):
    if not condition:
        raise ApiError(status, code, message)


def text_field(value, name, maximum=100_000, *, optional=False):
    require(isinstance(value, str) and len(value) <= maximum and (optional or value.strip()),
            f"{name} 必须为{'可空' if optional else '非空'}文本，最多 {maximum} 字符")
    return value


def effective_config(level: str, overrides: dict | None = None) -> dict:
    require(isinstance(level, str) and level in LEVELS, "thinking_level 必须为 low/medium/high/max/ultra")
    overrides = {} if overrides is None else overrides
    require(isinstance(overrides, dict), "overrides 必须为对象")
    defaults = deepcopy(presets()[level]["defaults"])
    require(not (set(overrides) - set(defaults)), "overrides 存在未知字段")
    for key, value in overrides.items():
        if key == "budget":
            require(isinstance(value, dict) and not (set(value) - set(defaults[key])), "budget 存在未知字段")
            defaults[key].update(value)
        else:
            defaults[key] = deepcopy(value)
    for key in ("execution_arrangement", "focus", "human_checkpoints"):
        text_field(defaults[key], key, 10_000, optional=True)
    require(defaults["human_mode"] in ("autonomous", "on_request", "key_checkpoints"), "human_mode 无效")
    allowed = defaults["allowed_agents"]
    require(isinstance(allowed, list) and allowed and all(isinstance(x, str) and x in AGENT_IDS for x in allowed)
            and len(set(allowed)) == len(allowed) and "trae" in allowed, "allowed_agents 必须包含 trae，且不得重复或包含未知 Agent")
    limits = {"max_parallel": (1, 16), "max_work_orders": (1, 200), "max_rework_rounds": (0, 10)}
    for key, (lower, upper) in limits.items():
        value = defaults["budget"][key]
        require(type(value) is int and lower <= value <= upper, f"{key} 必须为 {lower}–{upper} 整数")
    return defaults

