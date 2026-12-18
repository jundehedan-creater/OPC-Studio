import type { TaskDispatch } from "./api";

/** A native command's return is not a task receipt. Only the backend records acknowledgement. */
export function dispatchView(dispatch: TaskDispatch | null | undefined) {
  switch (dispatch?.state) {
    case undefined:
      return {
        label: "未派发",
        detail: "任务已登记，可以派发给 TRAE。",
        canDispatch: true,
      };
    case "requested":
      return {
        label: "等待本地扩展",
        detail: "派发请求已登记，等待本地扩展接收。",
        canDispatch: false,
      };
    case "reserved":
      return {
        label: "准备提交",
        detail: "本地扩展已接收请求，准备提交给 TRAE。",
        canDispatch: false,
      };
    case "sending":
      return {
        label: "正在提交",
        detail: "正在提交给 TRAE，尚未确认签收。",
        canDispatch: false,
      };
    case "submitted":
      return {
        label: "等待 TRAE 签收",
        detail: "派发已提交，等待 TRAE 实际签收。",
        canDispatch: false,
      };
    case "acknowledged":
      return {
        label: "TRAE 已签收",
        detail: "TRAE 已实际签收这项任务。",
        canDispatch: false,
      };
    case "blocked":
      return {
        label: "派发受阻",
        detail: "本次派发未启动，请检查本地扩展后核对原任务。",
        canDispatch: false,
      };
    default:
      return {
        label: "提交情况待核对",
        detail: "提交结果尚未确认，请先核对原任务，不要重复创建或派发。",
        canDispatch: false,
      };
  }
}
