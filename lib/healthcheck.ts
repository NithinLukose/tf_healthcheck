import axios from "axios";
import { Service, ServiceStatus } from "./types";

const TIMEOUT_MS = 2000;
const UP_THRESHOLD_MS = 500;
const SLOW_THRESHOLD_MS = 2000;

export async function runHealthCheck(
  id: string,
  name: string,
  url: string,
): Promise<Service> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  const start = Date.now();
  let status: ServiceStatus = "DOWN";
  let latencyMs = 0;

  try {
    const response = await axios.get(url, { timeout: TIMEOUT_MS });
    latencyMs = Date.now() - start;

    if (response.status >= 200 && response.status < 300) {
      if (latencyMs < UP_THRESHOLD_MS) {
        status = "UP";
      } else if (latencyMs < SLOW_THRESHOLD_MS) {
        status = "SLOW";
      } else {
        status = "DOWN";
      }
    }
  } catch {
    latencyMs = Date.now() - start;
    status = "DOWN";
  } finally {
    clearTimeout(timeout);
  }

  const healthScore = status === "UP" ? 100 : status === "SLOW" ? 50 : 0;

  return {
    id,
    name,
    url,
    status,
    latencyMs,
    lastCheckedAt: new Date().toISOString(),
    healthScore,
  };
}
