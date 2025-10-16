import { openDB } from "idb";

export interface RecordType {
  id?: number;
  title: string;
  description: string;
  date: string;
}

const dbPromise = openDB("offlineDB", 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains("tasks")) {
      db.createObjectStore("tasks", { keyPath: "id", autoIncrement: true });
    }
  },
});

export const saveRecord = async (record: RecordType) => {
  const db = await dbPromise;
  await db.add("tasks", record);
};

export const getAllRecords = async (): Promise<RecordType[]> => {
  const db = await dbPromise;
  return await db.getAll("tasks");
};
