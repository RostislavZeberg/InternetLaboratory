"use client";

import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { contactApi } from "@/lib/api";
import { ContactFormData, ContactResponse } from "@/types";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Имя должно содержать минимум 2 символа").max(100),
  phone: z
    .string()
    .min(5, "Телефон слишком короткий")
    .regex(/^[\d\+\-\(\)\s]+$/, "Недопустимые символы в телефоне"),
  email: z.string().email("Некорректный email"),
  comment: z.string().min(1, "Комментарий обязателен").max(2000),
});

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    phone: "",
    email: "",
    comment: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [result, setResult] = useState<ContactResponse | null>(null);

  const mutation = useMutation<ContactResponse, { status: number; data: ContactResponse }, ContactFormData>({
    mutationFn: contactApi.send,
    onSuccess: (data) => {
      setResult(data);
      if (data.success) {
        setFormData({ name: "", phone: "", email: "", comment: "" });
        setErrors({});
      }
    },
    onError: (error) => {
      setResult(error.data);
    },
  });

  const validate = useCallback((): boolean => {
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: ContactFormErrors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ContactFormData;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  }, [formData]);

  const handleChange = useCallback(
    (field: keyof ContactFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setResult(null);
      if (validate()) {
        mutation.mutate(formData);
      }
    },
    [formData, validate, mutation]
  );

  return {
    formData,
    errors,
    result,
    isSubmitting: mutation.isPending,
    handleChange,
    handleSubmit,
  };
}
