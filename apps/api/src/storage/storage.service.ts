import { BadRequestException, Injectable } from "@nestjs/common";
import { Client } from "minio";
import { randomUUID } from "crypto";

const allowedVideoTypes = new Set([
  "video/mp4",
  "video/quicktime",
  "video/webm",
]);

const allowedAudioTypes = new Set([
  "audio/mpeg",
  "audio/wav",
  "audio/x-wav",
  "audio/mp4",
  "audio/x-m4a",
]);

@Injectable()
export class StorageService {
  private readonly client: Client;
  private readonly bucket = process.env.S3_BUCKET || "verilink-private";

  constructor() {
    const endpoint = new URL(process.env.S3_ENDPOINT || "http://localhost:9000");
    this.client = new Client({
      endPoint: endpoint.hostname,
      port: endpoint.port ? Number(endpoint.port) : endpoint.protocol === "https:" ? 443 : 80,
      useSSL: endpoint.protocol === "https:",
      accessKey: process.env.S3_ACCESS_KEY || "",
      secretKey: process.env.S3_SECRET_KEY || "",
      region: process.env.S3_REGION || "us-east-1",
    });
  }

  validateUpload(type: "video" | "audio", mimeType: string, byteSize: number) {
    const allowed = type === "video" ? allowedVideoTypes : allowedAudioTypes;
    const maximum = type === "video"
      ? Number(process.env.MAX_VIDEO_BYTES || 104857600)
      : Number(process.env.MAX_AUDIO_BYTES || 26214400);

    if (!allowed.has(mimeType)) throw new BadRequestException("Type de fichier non accepté.");
    if (!Number.isSafeInteger(byteSize) || byteSize <= 0 || byteSize > maximum) {
      throw new BadRequestException("Taille de fichier non acceptée.");
    }
  }

  createPrivateKey(type: "video" | "audio", originalName: string) {
    const extension = originalName.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
    return `${type}/${randomUUID()}.${extension}`;
  }

  async ensureBucket() {
    if (!await this.client.bucketExists(this.bucket)) {
      await this.client.makeBucket(this.bucket, process.env.S3_REGION || "us-east-1");
    }
  }

  put(objectKey: string, stream: NodeJS.ReadableStream, size: number, mimeType: string) {
    return this.client.putObject(this.bucket, objectKey, stream, size, { "Content-Type": mimeType });
  }

  getTemporaryUrl(objectKey: string, expiresSeconds = 300) {
    return this.client.presignedGetObject(this.bucket, objectKey, expiresSeconds);
  }
}
