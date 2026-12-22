import { mkdir, open } from 'node:fs/promises';
import { dirname } from 'node:path';

export type OperationLog = {
  write(entry: { action: string; entity: string; id?: number }): Promise<void>;
  close(): Promise<void>;
};

export async function openOperationLog(filePath: string): Promise<OperationLog> {
  await mkdir(dirname(filePath), { recursive: true });
  const handle = await open(filePath, 'a');
  console.log(`[operation-log] fd=${handle.fd} path=${filePath}`);

  return {
    async write(entry) {
      const line = `${JSON.stringify({ ...entry, timestamp: new Date().toISOString() })}\n`;
      await handle.write(line);
    },
    async close() {
      await handle.close();
    },
  };
}
