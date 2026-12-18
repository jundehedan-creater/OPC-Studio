/** A user-triggered handoff, containing no credential and never dispatching work by itself. */
export function claimPrompt(taskId: string, workspace: string) {
  return `请在工程目录 ${workspace} 处理 OPC 工作台任务 ${taskId}。\n先调用 connection_status 确认连接，再调用 claim_workbench_task(task_id="${taskId}")，只领取这项任务。\n领取成功后，以返回的 config 为准，由 TRAE 统筹；按需交给 Hermes 本地线、Grok Bot 云端线。只登记实际发生的执行、结果与依据。\n需要用户确认时调用 ask_workbench_user，随后使用 wait_workbench_user(task_id="${taskId}", lease_token=领取返回值, question_id=问题返回值, wait_seconds=25) 等待 Studio 中的回答。超时后继续等待同一问题，不重复提问。\n完成后提交真实检查项，并登记实际产物。`;
}
export function downloadFilename(relativePath: string, title: string) {
  return relativePath.split(/[\\/]/).at(-1)?.trim() || title;
}
