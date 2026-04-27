export type ServiceStatus = "UP" | "SLOW" | "DOWN";

export interface Service {
  id: string;
  name: string;
  url: string;
  status: ServiceStatus;
  latencyMs: number;
  lastCheckedAt: string;
  healthScore: number;
}
