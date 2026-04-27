import db from "./db";
import { Service } from "./types";

export function getAllServices(): Service[] {
  return db.prepare("SELECT * FROM services").all() as Service[];
}

export function getServiceById(id: string): Service | undefined {
  return db.prepare("SELECT * FROM services WHERE id = ?").get(id) as
    | Service
    | undefined;
}

export function insertService(service: Service): void {
  db.prepare(
    `
    INSERT INTO services (id, name, url, status, latencyMs, lastCheckedAt, healthScore)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `,
  ).run(
    service.id,
    service.name,
    service.url,
    service.status,
    service.latencyMs,
    service.lastCheckedAt,
    service.healthScore,
  );
}

export function deleteService(id: string): void {
  db.prepare("DELETE FROM services WHERE id = ?").run(id);
}

export function updateServiceHealth(service: Service): number {
  const result = db
    .prepare(
      `
    UPDATE services 
    SET status = ?, latencyMs = ?, lastCheckedAt = ?, healthScore = ?
    WHERE id = ?
  `,
    )
    .run(
      service.status,
      service.latencyMs,
      service.lastCheckedAt,
      service.healthScore,
      service.id,
    );
  return result.changes;
}
