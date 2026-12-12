"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { AnimatePresence, Reorder, motion } from "motion/react";
import { AlertCircle, ArrowLeft, GripVertical, ImageUp, Loader2, Plus, Trash2, X } from "lucide-react";
import { deleteProduct, saveProduct, type ProductFormState } from "@/app/actions/catalog";
import { CATEGORIES } from "@/data/company";
import { cn } from "@/lib/utils";

export type ProductDraft = {
  id?: string;
  name: string;
  code: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  applications: string;
  image: string;
  alt: string;
  specs: { label: string; value: string }[];
  status: "DRAFT" | "PUBLISHED";
  featured: boolean;
  sortOrder: number;
};

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

let rowId = 0;
const withKeys = (specs: { label: string; value: string }[]) => specs.map((s) => ({ ...s, key: ++rowId }));

function Err({ msg }: { msg?: string }) {
  return msg ? (
    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-selvedge">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {msg}
    </p>
  ) : null;
}

function Label({ htmlFor, children, hint }: { htmlFor: string; children: React.ReactNode; hint?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between gap-3 font-medium">
      {children}
      {hint && <span className="text-sm font-normal text-slate">{hint}</span>}
    </label>
  );
}

export function ProductForm({ draft, canUpload }: { draft: ProductDraft; canUpload: boolean }) {
  const [state, action, pending] = useActionState<ProductFormState, FormData>(saveProduct, { status: "idle" });
  // Errors from the last save; a field's error clears as soon as it is edited.
  const [edited, setEdited] = useState<Set<string>>(new Set());
  const [lastState, setLastState] = useState(state);
  if (lastState !== state) {
    setLastState(state);
    setEdited(new Set());
  }
  const errors = Object.fromEntries(Object.entries(state.fieldErrors ?? {}).filter(([k]) => !edited.has(k)));
  const markEdited = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    const key = name === "specLabel" || name === "specValue" ? "specs" : name;
    if (key && state.fieldErrors?.[key] && !edited.has(key)) setEdited((s) => new Set(s).add(key));
  };
  const [name, setName] = useState(draft.name);
  const [slug, setSlug] = useState(draft.slug);
  const [slugTouched, setSlugTouched] = useState(!!draft.id);
  const [summary, setSummary] = useState(draft.summary);
  const [specs, setSpecs] = useState(() => withKeys(draft.specs));
  const [preview, setPreview] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);
  useEffect(() => {
    if (state.status === "error") document.querySelector("[data-form-alert]")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);

  const pickFile = (file?: File | null) => {
    if (!file || !fileRef.current) return;
    const dt = new DataTransfer();
    dt.items.add(file);
    fileRef.current.files = dt.files;
    setPreview(URL.createObjectURL(file));
  };

  const shownImage = preview ?? (draft.image || null);
  const field = (k: string) => cn("field", errors[k] && "border-selvedge ring-2 ring-selvedge/15");

  return (
    <form action={action} onInput={markEdited} onChange={markEdited} className="grid gap-8 lg:grid-cols-[1fr_380px]" noValidate>
      {draft.id && <input type="hidden" name="id" value={draft.id} />}
      <input type="hidden" name="image" value={draft.image} />

      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/admin/catalog" className="inline-flex items-center gap-2 text-slate hover:text-ink">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All products
            </Link>
            <h1 className="title mt-2">{draft.id ? `Edit ${draft.name}` : "Add a product"}</h1>
          </div>
        </div>

        <AnimatePresence>
          {state.status === "error" && state.message && (
            <motion.p
              data-form-alert
              role="alert"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 rounded-2xl bg-selvedge/10 px-5 py-3 font-medium text-selvedge"
            >
              <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" /> {state.message}
            </motion.p>
          )}
        </AnimatePresence>

        <fieldset className="space-y-5 rounded-[28px] bg-white p-6 sm:p-8">
          <legend className="sr-only">Basics</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="name">Product name</Label>
              <input
                id="name"
                name="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (!slugTouched) setSlug(slugify(e.target.value));
                }}
                className={field("name")}
                placeholder="Indigo Comfort Stretch Denim"
              />
              <Err msg={errors.name} />
            </div>
            <div>
              <Label htmlFor="code" hint="Shown on cards and quotes">Code</Label>
              <input id="code" name="code" required defaultValue={draft.code} className={cn(field("code"), "uppercase")} placeholder="MDM-DF-104" />
              <Err msg={errors.code} />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <select id="category" name="category" defaultValue={draft.category} className={field("category")}>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
              <Err msg={errors.category} />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="slug" hint="Filled in from the name">Web address</Label>
              <div className={cn(field("slug"), "flex items-center gap-1 p-0 pl-4 focus-within:ring-2")}>
                <span className="shrink-0 text-slate">/products/</span>
                <input
                  id="slug"
                  name="slug"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugify(e.target.value));
                  }}
                  className="min-w-0 flex-1 bg-transparent py-3.5 pr-4 outline-none"
                />
              </div>
              <Err msg={errors.slug} />
            </div>
          </div>
        </fieldset>

        <fieldset className="space-y-5 rounded-[28px] bg-white p-6 sm:p-8">
          <legend className="sr-only">Description</legend>
          <div>
            <Label htmlFor="summary" hint={`${summary.length}/160`}>One-line summary</Label>
            <input id="summary" name="summary" maxLength={160} value={summary} onChange={(e) => setSummary(e.target.value)} className={field("summary")} placeholder="A soft 2% stretch denim for everyday slim fits." />
            <Err msg={errors.summary} />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <textarea id="description" name="description" rows={5} defaultValue={draft.description} className={field("description")} />
            <Err msg={errors.description} />
          </div>
          <div>
            <Label htmlFor="applications">Typical use</Label>
            <input id="applications" name="applications" defaultValue={draft.applications} className={field("applications")} placeholder="Slim jeans, stretch jackets" />
            <Err msg={errors.applications} />
          </div>
        </fieldset>

        <fieldset className="rounded-[28px] bg-white p-6 sm:p-8">
          <legend className="sr-only">Specification</legend>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-xl font-medium">Specification</h2>
            <p className="text-sm text-slate">The code row is added for you. The first two rows show on product cards. Drag to reorder.</p>
          </div>
          <Reorder.Group axis="y" values={specs} onReorder={setSpecs} className="mt-5 space-y-2.5">
            <AnimatePresence initial={false}>
              {specs.map((s, i) => (
                <Reorder.Item
                  key={s.key}
                  value={s}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-2 rounded-2xl bg-cotton/70 p-2"
                >
                  <GripVertical className="h-5 w-5 shrink-0 cursor-grab text-slate active:cursor-grabbing" aria-hidden="true" />
                  <input
                    name="specLabel"
                    aria-label={`Row ${i + 1} label`}
                    value={s.label}
                    onChange={(e) => setSpecs((rows) => rows.map((r) => (r.key === s.key ? { ...r, label: e.target.value } : r)))}
                    placeholder="Composition"
                    className="field w-[38%] bg-white py-2.5"
                  />
                  <input
                    name="specValue"
                    aria-label={`Row ${i + 1} value`}
                    value={s.value}
                    onChange={(e) => setSpecs((rows) => rows.map((r) => (r.key === s.key ? { ...r, value: e.target.value } : r)))}
                    placeholder="98% cotton, 2% elastane"
                    className="field min-w-0 flex-1 bg-white py-2.5"
                  />
                  <button
                    type="button"
                    onClick={() => setSpecs((rows) => rows.filter((r) => r.key !== s.key))}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate hover:bg-white hover:text-selvedge"
                    aria-label={`Remove row ${i + 1}`}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </Reorder.Item>
              ))}
            </AnimatePresence>
          </Reorder.Group>
          <Err msg={errors.specs} />
          <button type="button" onClick={() => setSpecs((rows) => [...rows, ...withKeys([{ label: "", value: "" }])])} className="btn btn-ghost mt-4 min-h-11 text-sm text-ink" disabled={specs.length >= 14}>
            <Plus className="h-4 w-4" aria-hidden="true" /> Add row
          </button>
        </fieldset>
      </div>

      <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[28px] bg-white p-6">
          <h2 className="text-xl font-medium">Photo</h2>
          <label
            htmlFor="photo"
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              pickFile(e.dataTransfer.files[0]);
            }}
            className={cn(
              "group relative mt-4 flex aspect-4/5 cursor-pointer items-center justify-center overflow-hidden rounded-[22px] border-2 border-dashed transition-colors",
              drag ? "border-selvedge bg-selvedge/5" : errors.photo ? "border-selvedge" : "border-line bg-cotton/60 hover:border-chambray",
              !canUpload && "pointer-events-none opacity-60",
            )}
          >
            {shownImage ? (
              <>
                {preview ? (
                  // Local preview of the chosen file before upload
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview} alt="" className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <Image src={shownImage} alt="" fill sizes="380px" className="object-cover" />
                )}
                <span className="glass-dark absolute inset-x-4 bottom-4 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <ImageUp className="h-4 w-4" aria-hidden="true" /> Replace photo
                </span>
              </>
            ) : (
              <span className="flex flex-col items-center gap-3 px-6 text-center text-slate">
                <span className="icon-pop flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-ink">
                  <ImageUp className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-medium text-ink">Drop a photo here or click to choose</span>
                <span className="text-sm">JPG, PNG, WebP or AVIF, up to 4 MB. Portrait 4:5 looks best.</span>
              </span>
            )}
          </label>
          <input
            ref={fileRef}
            id="photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            onChange={(e) => pickFile(e.target.files?.[0])}
          />
          {!canUpload && <p className="mt-2 text-sm text-slate">Photo upload needs SUPABASE_URL and SUPABASE_SECRET_KEY on the server.</p>}
          <Err msg={errors.photo} />
          <div className="mt-4">
            <Label htmlFor="alt" hint="For screen readers">Photo description</Label>
            <textarea id="alt" name="alt" rows={2} defaultValue={draft.alt} className={field("alt")} placeholder="Folded roll of indigo denim showing the twill" />
            <Err msg={errors.alt} />
          </div>
        </div>

        <div className="space-y-4 rounded-[28px] bg-white p-6">
          <h2 className="text-xl font-medium">Visibility</h2>
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cotton p-1.5">
            {(["PUBLISHED", "DRAFT"] as const).map((s) => (
              <label key={s} className="relative cursor-pointer">
                <input type="radio" name="status" value={s} defaultChecked={draft.status === s} className="peer sr-only" />
                <span className="block rounded-xl py-2.5 text-center font-medium text-slate transition-colors peer-checked:bg-white peer-checked:text-ink peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-ink">
                  {s === "PUBLISHED" ? "Live" : "Draft"}
                </span>
              </label>
            ))}
          </div>
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="featured" defaultChecked={draft.featured} className="mt-1 h-5 w-5 accent-selvedge" />
            <span>
              <span className="font-medium">Feature on the home page</span>
              <span className="block text-sm text-slate">Up to six featured products show in the home page selection.</span>
            </span>
          </label>
          <div>
            <Label htmlFor="sortOrder" hint="Lower comes first">Position</Label>
            <input id="sortOrder" name="sortOrder" type="number" min={0} step={10} defaultValue={draft.sortOrder} className="field" />
          </div>
        </div>

        <div className="space-y-3">
          <button type="submit" className="btn btn-red w-full" disabled={pending}>
            {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            {pending ? "Saving…" : draft.id ? "Save changes" : "Add product"}
          </button>
          {draft.id && (
            <div className="flex items-center justify-center gap-4 text-sm">
              <Link href={`/products/${draft.slug}`} target="_blank" className="link-u text-slate">
                View on site
              </Link>
              {!confirmDelete ? (
                <button type="button" onClick={() => setConfirmDelete(true)} className="flex items-center gap-1.5 text-selvedge hover:underline">
                  <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete product
                </button>
              ) : null}
            </div>
          )}
          <AnimatePresence>
            {confirmDelete && draft.id && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-selvedge/10 p-4 text-sm">
                <p className="font-medium text-selvedge">Delete {draft.name}? It disappears from the site straight away.</p>
                <div className="mt-3 flex gap-2">
                  <button type="submit" formAction={deleteProduct} formNoValidate className="btn btn-red min-h-10 px-4 text-sm">
                    Delete
                  </button>
                  <button type="button" onClick={() => setConfirmDelete(false)} className="btn btn-ghost min-h-10 px-4 text-sm text-ink">
                    Keep it
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </form>
  );
}
