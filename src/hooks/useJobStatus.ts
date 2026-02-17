import { useCallback, useState } from "react";
import { toast } from "sonner";

export type JobStatus = "Not Applied" | "Applied" | "Rejected" | "Selected";

const STATUS_STORAGE_KEY = "jobTrackerStatus";
const HISTORY_STORAGE_KEY = "jobTrackerStatusHistory";

type StatusMap = Record<number, JobStatus>;

interface StatusHistoryEntry {
  status: JobStatus;
  updatedAt: string;
}

type StatusHistoryMap = Record<number, StatusHistoryEntry>;

function getStoredStatuses(): StatusMap {
  try {
    const raw = localStorage.getItem(STATUS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, JobStatus>;
    const result: StatusMap = {};
    for (const [key, value] of Object.entries(parsed)) {
      const id = Number(key);
      if (!Number.isNaN(id) && isValidStatus(value)) {
        result[id] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function getStoredHistory(): StatusHistoryMap {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<
      string,
      { status: JobStatus; updatedAt: string }
    >;
    const result: StatusHistoryMap = {};
    for (const [key, value] of Object.entries(parsed)) {
      const id = Number(key);
      if (
        !Number.isNaN(id) &&
        value &&
        typeof value.updatedAt === "string" &&
        isValidStatus(value.status)
      ) {
        result[id] = {
          status: value.status,
          updatedAt: value.updatedAt,
        };
      }
    }
    return result;
  } catch {
    return {};
  }
}

function isValidStatus(value: unknown): value is JobStatus {
  return (
    value === "Not Applied" ||
    value === "Applied" ||
    value === "Rejected" ||
    value === "Selected"
  );
}

export function useJobStatus() {
  const [statusMap, setStatusMap] = useState<StatusMap>(() => getStoredStatuses());
  const [historyMap, setHistoryMap] = useState<StatusHistoryMap>(() => getStoredHistory());

  const getStatus = useCallback(
    (jobId: number): JobStatus => statusMap[jobId] ?? "Not Applied",
    [statusMap],
  );

  const getHistoryEntry = useCallback(
    (jobId: number): StatusHistoryEntry | undefined => historyMap[jobId],
    [historyMap],
  );

  const setStatus = useCallback((jobId: number, status: JobStatus) => {
    setStatusMap((prev) => {
      const next: StatusMap = { ...prev, [jobId]: status };
      try {
        // Persist simple id -> status map as required
        const toStore: Record<number, JobStatus> = next;
        localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(toStore));
      } catch {
        // ignore storage failures
      }
      return next;
    });

    setHistoryMap((prev) => {
      const next: StatusHistoryMap = { ...prev };

      if (status === "Not Applied") {
        // Resetting to default clears history entry
        delete next[jobId];
      } else {
        next[jobId] = {
          status,
          updatedAt: new Date().toISOString(),
        };
      }

      try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage failures
      }

      return next;
    });

    if (status !== "Not Applied") {
      toast(`Status updated: ${status}`);
    }
  }, []);

  const clearAll = useCallback(() => {
    setStatusMap({});
    setHistoryMap({});
    try {
      localStorage.removeItem(STATUS_STORAGE_KEY);
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // ignore storage failures
    }
  }, []);

  return {
    statusMap,
    historyMap,
    getStatus,
    getHistoryEntry,
    setStatus,
    clearAll,
  };
}

