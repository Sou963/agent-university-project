import { ENDPOINTS, request, uploadFile } from "./api";
import { USE_MOCK_DATA } from "../utils/constants";
import { demoDocuments, mockResponse } from "./mockData";
import { sleep, uid } from "../utils/helpers";

let documents = [...demoDocuments];

export const documentService = {
  async listDocuments() {
    if (USE_MOCK_DATA) return mockResponse(documents);
    return request("get", ENDPOINTS.documents.root);
  },

  async getDocument(id) {
    if (USE_MOCK_DATA) {
      const document = documents.find((item) => item.id === id);
      if (!document) throw new Error("Document not found");
      return mockResponse(document);
    }
    return request("get", ENDPOINTS.documents.item(id));
  },

  async uploadDocument(file, onProgress) {
    if (USE_MOCK_DATA) {
      for (let progress = 0; progress <= 100; progress += 10) {
        onProgress?.(progress);
        await sleep(70);
      }
      const document = {
        id: uid("doc"),
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        status: "processing",
        pages: null,
        chunks: null,
        uploadedAt: new Date().toISOString(),
        demo: true,
      };
      documents = [document, ...documents];
      // Demo processing completes shortly after upload.
      setTimeout(() => {
        documents = documents.map((item) =>
          item.id === document.id ? { ...item, status: "ready", pages: 12, chunks: 48 } : item
        );
      }, 4000);
      return mockResponse(document, 150);
    }
    return uploadFile(ENDPOINTS.documents.upload, file, onProgress);
  },

  async deleteDocument(id) {
    if (USE_MOCK_DATA) {
      documents = documents.filter((document) => document.id !== id);
      return mockResponse({ ok: true }, 180);
    }
    return request("delete", ENDPOINTS.documents.item(id));
  },

  async askDocument(documentId, question) {
    if (USE_MOCK_DATA) {
      return mockResponse(
        {
          answer: `In the demo document, the short answer to "**${question}**" is that the key ideas are introduced in the first section and expanded with examples later. Upload real files with the backend enabled for actual retrieval.`,
          sources: [{ documentId, page: 1 }],
          demo: true,
        },
        600
      );
    }
    return request("post", ENDPOINTS.documents.ask(documentId), {
      data: { question },
    });
  },
};
