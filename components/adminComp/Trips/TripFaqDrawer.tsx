"use client";

import { useEffect, useState } from "react";
import { FiEdit2, FiLoader, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { toast } from "sonner";
import { TripApiItem } from "@/models/trip";
import { TripContentTranslations, TripFaqItem } from "@/models/tripContent";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  useCreateTripFaq,
  useDeleteTripFaq,
  useTripFaqs,
  useTripFaqTranslations,
  useUpdateTripFaq,
} from "@/features/trips/useTripFaqs";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

const emptyTranslations = (): TripContentTranslations => ({ en: "", fr: "", ru: "", ro: "", it: "" });

export default function TripFaqDrawer({ trip, onClose }: { trip: TripApiItem | null; onClose: () => void }) {
  const tripId = trip?.id || 0;
  const [editing, setEditing] = useState<TripFaqItem | null>(null);
  const [question, setQuestion] = useState(emptyTranslations);
  const [answer, setAnswer] = useState(emptyTranslations);
  const list = useTripFaqs(tripId, "EN");
  const translated = useTripFaqTranslations(editing?.id || null);
  const create = useCreateTripFaq(tripId);
  const update = useUpdateTripFaq();
  const remove = useDeleteTripFaq();
  const pending = create.isPending || update.isPending || remove.isPending;

  useEffect(() => {
    setEditing(null);
    setQuestion(emptyTranslations());
    setAnswer(emptyTranslations());
  }, [tripId]);
  useEffect(() => {
    if (translated.data) {
      setQuestion(translated.data.question);
      setAnswer(translated.data.answer);
    }
  }, [translated.data]);

  if (!trip) return null;

  const beginEdit = (item: TripFaqItem) => {
    setEditing(item);
    setQuestion({ ...emptyTranslations(), en: item.question });
    setAnswer({ ...emptyTranslations(), en: item.answer });
  };
  const resetForm = () => {
    setEditing(null);
    setQuestion(emptyTranslations());
    setAnswer(emptyTranslations());
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!question.en.trim() || !answer.en.trim()) {
      toast.error("English question and answer are required.");
      return;
    }
    const payload = {
      question: Object.fromEntries(Object.entries(question).map(([key, value]) => [key, value.trim()])) as TripContentTranslations,
      answer: Object.fromEntries(Object.entries(answer).map(([key, value]) => [key, value.trim()])) as TripContentTranslations,
    };
    try {
      if (editing) await update.mutateAsync({ id: editing.id, ...payload });
      else await create.mutateAsync(payload);
      toast.success(editing ? "Trip FAQ updated." : "Trip FAQ created.");
      resetForm();
    } catch (error) {
      toast.error(extractErrorMessage(error, "Unable to save trip FAQ."));
    }
  };
  const deleteItem = async (item: TripFaqItem) => {
    if (!window.confirm(`Delete FAQ #${item.id}?`)) return;
    try {
      await remove.mutateAsync(item.id);
      if (editing?.id === item.id) resetForm();
      toast.success("Trip FAQ deleted.");
    } catch (error) {
      toast.error(extractErrorMessage(error, "Unable to delete trip FAQ."));
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#101C49]/30 backdrop-blur-xs">
      <button className="absolute inset-0 cursor-default" aria-label="Close FAQ manager" onClick={onClose} />
      <aside className="absolute inset-y-0 right-0 w-full max-w-3xl overflow-y-auto bg-white p-5 sm:p-8 shadow-2xl">
        <header className="mb-6 flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Trip #{trip.id}</p><h2 className="mt-1 text-2xl font-bold text-[#101C49]">Trip FAQs: {trip.name}</h2></div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-slate-100"><FiX /></button>
        </header>
        <div className="mb-8 space-y-3">
          <h3 className="font-bold text-[#101C49]">Existing questions</h3>
          {list.isLoading && <FiLoader className="animate-spin" />}
          {list.isError && <p className="text-sm text-red-700">{extractErrorMessage(list.error, "Unable to load trip FAQs.")}</p>}
          {!list.isLoading && !list.isError && list.data?.length === 0 && <p className="text-sm text-slate-500">No FAQs for this trip yet.</p>}
          {list.data?.map((item) => <div key={item.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-4">
            <div><p className="font-semibold text-[#101C49]">{item.question}</p><p className="mt-1 text-sm text-slate-600">{item.answer}</p></div>
            <div className="flex shrink-0 gap-1"><button type="button" onClick={() => beginEdit(item)} title="Edit FAQ" className="rounded-lg p-2 hover:bg-slate-100"><FiEdit2 /></button><button type="button" onClick={() => void deleteItem(item)} title="Delete FAQ" disabled={pending} className="rounded-lg p-2 text-red-700 hover:bg-red-50"><FiTrash2 /></button></div>
          </div>)}
        </div>
        <form onSubmit={submit} className="space-y-5">
          <div className="flex items-center justify-between"><h3 className="font-bold text-[#101C49]">{editing ? "Edit question" : "Add a question"}</h3>{editing && <button type="button" onClick={resetForm} className="text-sm text-slate-600">Cancel edit</button>}</div>
          {TRIP_TYPE_LANGUAGES.map((lang) => {
            const key = lang.code.toLowerCase() as keyof TripContentTranslations;
            return <fieldset key={key} className="grid gap-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-2"><legend className="px-1 text-xs font-bold uppercase text-slate-600">{lang.label}</legend>
              <label className="text-xs font-semibold text-slate-600">Question<input required={key === "en"} value={question[key]} onChange={(e) => setQuestion((old) => ({ ...old, [key]: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900" /></label>
              <label className="text-xs font-semibold text-slate-600">Answer<textarea required={key === "en"} rows={2} value={answer[key]} onChange={(e) => setAnswer((old) => ({ ...old, [key]: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900" /></label>
            </fieldset>;
          })}
          <button type="submit" disabled={pending || translated.isFetching} className="inline-flex items-center gap-2 rounded-xl bg-[#101C49] px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{pending ? <FiLoader className="animate-spin" /> : <FiPlus />}{editing ? "Save FAQ" : "Create FAQ"}</button>
        </form>
      </aside>
    </div>
  );
}
