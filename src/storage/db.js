import { openDB } from "idb";

const DB_NAME = "circuit-learning";
const DB_VERSION = 1;

export async function getDb() {
  return await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("progress")) {
        db.createObjectStore("progress");
      }
      if (!db.objectStoreNames.contains("settings")) {
        db.createObjectStore("settings");
      }
    },
  });
}

export async function getProgress(challengeId) {
  const db = await getDb();
  return await db.get("progress", challengeId);
}

export async function setProgress(challengeId, value) {
  const db = await getDb();
  await db.put("progress", value, challengeId);
}

export async function getSettings() {
  const db = await getDb();
  return await db.get("settings", "app");
}

export async function setSettings(value) {
  const db = await getDb();
  await db.put("settings", value, "app");
}
