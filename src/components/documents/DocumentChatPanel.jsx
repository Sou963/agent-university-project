import React, { useState } from "react";
import { MessageSquareText, Send } from "lucide-react";
import { toast } from "sonner";
import Modal from "../common/Modal";
import Button from "../common/Button";
import Select from "../common/Select";
import Textarea from "../common/Textarea";
import MarkdownMessage from "../chat/MarkdownMessage";
import { documentService } from "../../services/documentService";

export default function DocumentChatPanel({ open, onClose, documents, initialDocument }) {
  const [documentId, setDocumentId] = useState(initialDocument?.id || "");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (open) {
      setDocumentId(initialDocument?.id || documents[0]?.id || "");
      setAnswer("");
      setQuestion("");
    }
  }, [open, initialDocument, documents]);

  const ask = async () => {
    if (!question.trim() || !documentId) return;
    setLoading(true);
    try {
      const result = await documentService.askDocument(documentId, question.trim());
      setAnswer(result.answer || "No answer was returned.");
    } catch {
      toast.error("Could not get an answer right now");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Ask about your document"
      description="Answers come from the backend's document retrieval pipeline."
      size="lg"
      footer={
        <Button size="sm" icon={Send} onClick={ask} loading={loading}>
          Ask question
        </Button>
      }
    >
      <div className="space-y-4">
        <Select
          label="Document"
          value={documentId}
          onChange={(event) => setDocumentId(event.target.value)}
          options={documents.map((document) => ({
            value: document.id,
            label: document.name,
          }))}
        />
        <Textarea
          label="Your question"
          rows={3}
          placeholder="What are the main findings in section 2?"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) ask();
          }}
        />
        {answer && (
          <div className="rounded-xl border border-accent/20 bg-accent-soft p-4">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-accent">
              <MessageSquareText className="size-3.5" /> Answer
            </div>
            <MarkdownMessage content={answer} />
          </div>
        )}
      </div>
    </Modal>
  );
}
