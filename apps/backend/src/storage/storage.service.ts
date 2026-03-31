import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';
import { randomUUID } from 'crypto';

@Injectable()
export class LocalStorageService {
  private readonly uploadRoot = join(process.cwd(), 'uploads');

  async saveBuffer(buffer: Buffer, extension: string) {
    await fs.mkdir(this.uploadRoot, { recursive: true });
    const key = `${randomUUID()}.${extension}`;
    const path = join(this.uploadRoot, key);
    await fs.writeFile(path, buffer);
    return {
      key,
      path,
      publicUrl: `${process.env.UPLOAD_BASE_URL}/${key}`
    };
  }

  async readBuffer(storageKey: string) {
    return fs.readFile(join(this.uploadRoot, storageKey));
  }
}
