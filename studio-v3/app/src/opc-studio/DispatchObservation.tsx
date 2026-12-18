import { useEffect, useState } from "react";
import type { DispatchBridgeStatus, StudioApi } from "./api";

export function DispatchObservation({
  api,
  pollMs = 5000,
}: {
  api: Pick<StudioApi, "dispatchStatus">;
  pollMs?: number;
}) {
  const [bridge, setBridge] = useState<DispatchBridgeStatus["bridge"]>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const read = async () => {
      try {
        const value = await api.dispatchStatus();
        if (!stopped) {
          setBridge(value.bridge);
          setFailed(false);
        }
      } catch {
        if (!stopped) setFailed(true);
      } finally {
        if (!stopped) timer = setTimeout(() => void read(), pollMs);
      }
    };
    void read();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [api, pollMs]);
  if (!failed && !bridge) return null;
  return (
    <p className="mt-3 text-xs text-muted-foreground">
      本地派发连接：
      {failed
        ? "无法读取"
        : !bridge?.connected
          ? "未连接"
          : bridge.ready
            ? "已就绪"
            : "尚未就绪"}
      。签收以任务记录为准。
    </p>
  );
}
