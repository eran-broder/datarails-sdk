/** Documents — versions, cycles, buckets. */

import type { BaseHttpClient } from "../http.js";
import type {
  Document,
  DocumentVersionTag,
  DocumentVersion,
  DocumentBucket,
  BucketTemplate,
  DocumentVersionDetail,
  LockedDimensionTag,
  DocumentDetail,
  CycleCustomTag,
  CycleSplit,
  ForecastDateTag,
} from "../types/index.js";

export interface IDocumentsApi {
  getDocuments(): Promise<Document[]>;
  getDocumentVersionTags(): Promise<DocumentVersionTag[]>;
  getCycleCustomTags(): Promise<CycleCustomTag[]>;
  updateCycleCustomTagVersions(body: unknown): Promise<unknown>;
  getCycleSplits(): Promise<CycleSplit[]>;
  getCycleCollectionProcess(params: { custom_tag_id?: number; period?: string }): Promise<unknown>;
  getForecastDocumentDateTags(): Promise<ForecastDateTag[]>;
  getForecastDateTagState(): Promise<ForecastDateTag[]>;
  getDocumentDetail(documentId: number): Promise<DocumentDetail>;
  getDocumentBucket(documentId: number): Promise<DocumentBucket>;
  getDocumentVersions(documentId: number): Promise<DocumentVersionDetail[]>;
  getDocumentLockedDimensionTags(documentId: number): Promise<LockedDimensionTag[]>;
  getDocumentVersionById(versionId: number): Promise<DocumentVersionDetail>;
  getDocumentVersionFile(versionId: number): Promise<string>;
  getBucketTemplates(bucketId: number): Promise<BucketTemplate[]>;
}

export const documentsMethods: IDocumentsApi & ThisType<BaseHttpClient> = {
  async getDocuments() {
    return this.get("/api/documents/v2");
  },
  async getDocumentVersionTags() {
    return this.get("/api/documents/versions/tags");
  },
  async getCycleCustomTags() {
    return this.get("/api/documents/cycles/custom_tags");
  },
  async updateCycleCustomTagVersions(body) {
    return this.put("/api/documents/cycles/custom_tags/versions", body);
  },
  async getCycleSplits() {
    return this.get("/api/documents/cycles/splits");
  },
  async getCycleCollectionProcess(params) {
    const qs = new URLSearchParams();
    if (params.custom_tag_id) qs.set("custom_tag_id", String(params.custom_tag_id));
    if (params.period) qs.set("period", params.period);
    return this.get(`/api/documents/cycles/collection_process?${qs}`);
  },
  async getForecastDocumentDateTags() {
    return this.get("/api/documents/date-tags/forecast/documents");
  },
  async getForecastDateTagState() {
    return this.get("/api/documents/date-tags/forecast/state");
  },
  async getDocumentDetail(documentId) {
    return this.get(`/api/documents/${documentId}`);
  },
  async getDocumentBucket(documentId) {
    return this.get(`/api/documents/${documentId}/bucket`);
  },
  async getDocumentVersions(documentId) {
    return this.get(`/api/documents/${documentId}/versions`);
  },
  async getDocumentLockedDimensionTags(documentId) {
    return this.get(`/api/documents/${documentId}/locked_dimension_tags`);
  },
  async getDocumentVersionById(versionId) {
    return this.get(`/api/documents/versions/${versionId}`);
  },
  async getDocumentVersionFile(versionId) {
    return this.get(`/api/documents/versions/${versionId}/file`);
  },
  async getBucketTemplates(bucketId) {
    return this.get(`/api/buckets/${bucketId}/templates`);
  },
};
