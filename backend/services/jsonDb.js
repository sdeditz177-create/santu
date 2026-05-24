import fs from 'fs/promises';
import path from 'path';

const dbPath = path.resolve('backend/data/db.json');

export const readDb = async () => JSON.parse(await fs.readFile(dbPath, 'utf-8'));

export const writeDb = async (data) => fs.writeFile(dbPath, JSON.stringify(data, null, 2));

export const updateDb = async (updater) => {
  const db = await readDb();
  const updated = await updater(db);
  await writeDb(updated);
  return updated;
};
