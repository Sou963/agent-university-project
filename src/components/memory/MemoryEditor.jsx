import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Modal from "../common/Modal";
import Button from "../common/Button";
import Input from "../common/Input";
import Textarea from "../common/Textarea";
import Select from "../common/Select";
import { MEMORY_CATEGORIES } from "../../utils/constants";

const schema = z.object({
  content: z.string().trim().min(3, "Write at least 3 characters"),
  category: z.string().min(1, "Choose a category"),
});

export default function MemoryEditor({ open, onClose, memory, onSave, loading }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { content: "", category: "personal" },
  });

  useEffect(() => {
    if (open)
      reset({
        content: memory?.content || "",
        category: memory?.category || "personal",
      });
  }, [open, memory, reset]);

  const submit = async (values) => {
    const result = await onSave(values);
    if (result?.success) onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={memory ? "Edit memory" : "Add a memory"}
      description="Memories are stored by the backend and used only when enabled."
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            size="sm"
            type="submit"
            form="memory-form"
            loading={isSubmitting || loading}
          >
            {memory ? "Save changes" : "Add memory"}
          </Button>
        </>
      }
    >
      <form id="memory-form" onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <Textarea
          label="What should Nova remember?"
          rows={4}
          placeholder="e.g. I prefer concise answers with code examples"
          error={errors.content?.message}
          {...register("content")}
        />
        <Select
          label="Category"
          options={MEMORY_CATEGORIES}
          error={errors.category?.message}
          {...register("category")}
        />
      </form>
    </Modal>
  );
}
