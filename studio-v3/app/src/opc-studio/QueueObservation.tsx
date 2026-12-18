import { useEffect, useState } from "react";
import type { StudioApi } from "./api";
/** Queue checks are an observed fact, not a claim that TRAE is online or waiting. */
export function QueueObservation({
  api,
  pollMs = 5000,
}: {
  api: Pick<StudioApi, "coordinatorStatus">;
  pollMs?: number;
}) {
  const [age, setAge] = useState<number | null | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const read = async () => {
      try {
        const value = await api.coordinatorStatus();
        const next = value.last_queue_check_age_seconds;
        if (next !== null && (!Number.isFinite(next) || next < 0))
          throw new Error("Invalid age");
        if (!stopped) {
          setAge(next);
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
  if (!failed && age === undefined) return null;
  return (
    <p className="mt-3 text-xs text-muted-foreground">
      最近一次队列接单检查：
      {failed
        ? "无法读取"
        : age === null
          ? "未检测到"
          : `${Math.floor(age ?? 0)}秒前`}
    </p>
  );
}
