"use client";

import { useEffect, useState } from "react";
import { FiEdit2, FiLoader, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { toast } from "sonner";
import ConfirmDeleteDialog from "@/components/adminComp/Common/ConfirmDeleteDialog";
import {
  FlightFaqItem,
  FlightFaqLocalizedField,
  emptyFlightFaqLocalizedField,
} from "@/models/flightFaq";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  useCreateFlightFaq,
  useDeleteFlightFaq,
  useFlightFaqList,
  useFlightFaqTranslations,
  useUpdateFlightFaq,
} from "@/features/flights/useFlightFaqs";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

interface FlightFaqDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FlightFaqDrawer({
  isOpen,
  onClose,
}: FlightFaqDrawerProps) {
  const [editing, setEditing] = useState<FlightFaqItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FlightFaqItem | null>(null);
  const [question, setQuestion] = useState<FlightFaqLocalizedField>(
    emptyFlightFaqLocalizedField
  );
  const [answer, setAnswer] = useState<FlightFaqLocalizedField>(
    emptyFlightFaqLocalizedField
  );

  const list = useFlightFaqList("en");
  const translated = useFlightFaqTranslations(editing?.id);
  const create = useCreateFlightFaq();
  const update = useUpdateFlightFaq();
  const remove = useDeleteFlightFaq();
  const pending = create.isPending || update.isPending || remove.isPending;
  const faqs = Array.isArray(list.data?.data) ? list.data.data : [];

  useEffect(() => {
    if (!isOpen) {
      setEditing(null);
      setDeleteTarget(null);
      setQuestion(emptyFlightFaqLocalizedField());
      setAnswer(emptyFlightFaqLocalizedField());
    }
  }, [isOpen]);

  useEffect(() => {
    if (translated.data && editing) {
      setQuestion(translated.data.question);
      setAnswer(translated.data.answer);
    }
  }, [translated.data, editing]);

  if (!isOpen) return null;

  const beginEdit = (item: FlightFaqItem) => {
    setEditing(item);
    setQuestion({ ...emptyFlightFaqLocalizedField(), en: item.question || "" });
    setAnswer({ ...emptyFlightFaqLocalizedField(), en: item.answer || "" });
  };

  const resetForm = () => {
    setEditing(null);
    setQuestion(emptyFlightFaqLocalizedField());
    setAnswer(emptyFlightFaqLocalizedField());
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!question.en.trim() || !answer.en.trim()) {
      toast.error("English question and answer are required.");
      return;
    }

    const payload = {
      question: Object.fromEntries(
        Object.entries(question).map(([key, value]) => [key, value.trim()])
      ) as unknown as FlightFaqLocalizedField,
      answer: Object.fromEntries(
        Object.entries(answer).map(([key, value]) => [key, value.trim()])
      ) as unknown as FlightFaqLocalizedField,
    };

    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, ...payload });
        toast.success("Flight FAQ updated.");
      } else {
        await create.mutateAsync(payload);
        toast.success("Flight FAQ created.");
      }
      resetForm();
    } catch (error) {
      toast.error(extractErrorMessage(error, "Unable to save flight FAQ."));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await remove.mutateAsync(deleteTarget.id);
      if (editing?.id === deleteTarget.id) resetForm();
      toast.success("Flight FAQ deleted.");
      setDeleteTarget(null);
    } catch (error) {
      toast.error(extractErrorMessage(error, "Unable to delete flight FAQ."));
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#101C49]/30 backdrop-blur-xs">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close Flights FAQ manager"
        onClick={onClose}
      />
      <aside className="absolute inset-y-0 right-0 w-full max-w-3xl overflow-y-auto bg-white p-5 sm:p-8 shadow-2xl">
        <header className="mb-6 flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Flights Support
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#101C49]">
              Flights FAQs
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 hover:bg-slate-100 cursor-pointer"
          >
            <FiX />
          </button>
        </header>

        <div className="mb-8 space-y-3">
          <h3 className="font-bold text-[#101C49]">Existing questions</h3>
          {list.isLoading && <FiLoader className="animate-spin" />}
          {list.isError && (
            <p className="text-sm text-red-700">
              {extractErrorMessage(list.error, "Unable to load flight FAQs.")}
            </p>
          )}
          {!list.isLoading && !list.isError && faqs.length === 0 && (
            <p className="text-sm text-slate-500">
              No flight FAQs have been added yet.
            </p>
          )}
          {faqs.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-4"
            >
              <div>
                <p className="font-semibold text-[#101C49]">{item.question}</p>
                <p className="mt-1 text-sm text-slate-600">{item.answer}</p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => beginEdit(item)}
                  title="Edit FAQ"
                  className="rounded-lg p-2 hover:bg-slate-100 cursor-pointer"
                >
                  <FiEdit2 />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  title="Delete FAQ"
                  disabled={pending}
                  className="rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[#101C49]">
              {editing ? "Edit question" : "Add a question"}
            </h3>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="text-sm text-slate-600 cursor-pointer"
              >
                Cancel edit
              </button>
            )}
          </div>
          {TRIP_TYPE_LANGUAGES.map((lang) => {
            const key = lang.code.toLowerCase() as keyof FlightFaqLocalizedField;
            return (
              <fieldset
                key={key}
                className="grid gap-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-2"
              >
                <legend className="px-1 text-xs font-bold uppercase text-slate-600">
                  {lang.label}
                </legend>
                <label className="text-xs font-semibold text-slate-600">
                  Question
                  <input
                    required={key === "en"}
                    value={question[key]}
                    onChange={(e) =>
                      setQuestion((old) => ({ ...old, [key]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                </label>
                <label className="text-xs font-semibold text-slate-600">
                  Answer
                  <textarea
                    required={key === "en"}
                    rows={2}
                    value={answer[key]}
                    onChange={(e) =>
                      setAnswer((old) => ({ ...old, [key]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                </label>
              </fieldset>
            );
          })}
          <button
            type="submit"
            disabled={pending || translated.isFetching}
            className="inline-flex items-center gap-2 rounded-xl bg-[#101C49] px-5 py-3 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
          >
            {pending ? <FiLoader className="animate-spin" /> : <FiPlus />}
            {editing ? "Save FAQ" : "Create FAQ"}
          </button>
        </form>
      </aside>

      <ConfirmDeleteDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Flight FAQ"
        description={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.question}"? This action cannot be undone.`
            : undefined
        }
        isPending={remove.isPending}
        onConfirm={handleConfirmDelete}
        onClose={() => {
          if (!remove.isPending) setDeleteTarget(null);
        }}
      />
    </div>
  );
}
