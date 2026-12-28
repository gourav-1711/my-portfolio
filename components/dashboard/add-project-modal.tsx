"use client";

import { useQuery } from "@tanstack/react-query";
import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import { X, Loader2, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MultiSelect } from "@/components/ui/multi-select";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import GalleryUpload from "@/components/gallery-upload";
import type { FileMetadata } from "@/hooks/use-file-upload";
import { Category, Project } from "@/lib/types";

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialData?: Project | null;
}

const optionalUrl = () =>
  Yup.string()
    .transform((value) => (value && value.trim() ? value.trim() : null))
    .url("Invalid URL")
    .nullable()
    .notRequired();

const projectSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  img: Yup.mixed()
    .required("Cover image is required")
    .test("fileSize", "File too large (max 10MB)", (value: any) => {
      if (typeof value === "string") return true;
      return value instanceof File && value.size <= 10 * 1024 * 1024;
    })
    .test("fileType", "Use PNG, JPG, WEBP, or GIF", (value: any) => {
      if (typeof value === "string") return true;
      return value instanceof File && value.type.startsWith("image/");
    }),
  category: Yup.array()
    .of(Yup.string())
    .min(1, "At least one category is required"),
  tags: Yup.array()
    .of(Yup.string())
    .test(
      "at-least-one",
      "At least one tag is required",
      (value) =>
        Array.isArray(value) && value.some((tag) => tag && tag.trim()),
    ),
  liveUrl: optionalUrl(),
  githubUrl: optionalUrl(),
});

const statusOptions = ["", "Live", "In Progress", "Completed", "Concept"];

function isGifUrl(url: string): boolean {
  return url.split("?")[0].toLowerCase().endsWith(".gif");
}

function buildMetadata(url: string, id: string, name: string): FileMetadata {
  return {
    id,
    name,
    size: 0,
    type: isGifUrl(url) ? "image/gif" : "image/jpeg",
    url,
  };
}

function buildInitialGallery(project?: Project | null): FileMetadata[] {
  if (!project || !Array.isArray(project.images)) return [];
  return project.images
    .filter((url) => typeof url === "string" && url.length > 0)
    .map((url, index) =>
      buildMetadata(url, `existing-gallery-${index}-${url.slice(-10)}`, `Media ${index + 1}`),
    );
}

async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });
  const data = await res.json();

  if (!res.ok || !data.url) {
    throw new Error(data.error || `Upload failed for ${file.name}`);
  }

  return data.url as string;
}

export function AddProjectModal({
  isOpen,
  onClose,
  onSuccess,
  initialData,
}: AddProjectModalProps) {
  const [submissionError, setSubmissionError] = useState("");
  const [galleryFiles, setGalleryFiles] = useState<
    (File | FileMetadata)[]
  >([]);
  const [uploadStatus, setUploadStatus] = useState("");

  // Fetch Categories Dynamically
  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await fetch("/api/categories");
      const data = await res.json();
      return data.data as Category[];
    },
    enabled: isOpen,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    if (isOpen) {
      setGalleryFiles(buildInitialGallery(initialData));
      setSubmissionError("");
      setUploadStatus("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialData?.id]);

  if (!isOpen) return null;

  const coverMetadata: FileMetadata[] = initialData?.img
    ? [
        buildMetadata(
          initialData.img,
          `existing-cover-${initialData.id}`,
          "Cover image",
        ),
      ]
    : [];

  const initialFeatures =
    initialData?.features && initialData.features.length > 0
      ? [...initialData.features]
      : [""];

  const initialResults =
    initialData?.results && initialData.results.length > 0
      ? initialData.results.map((result) =>
          typeof result === "string"
            ? { label: result, value: "" }
            : { label: result.label || "", value: result.value || "" },
        )
      : [{ label: "", value: "" }];

  const initialTags =
    initialData?.tags && initialData.tags.length > 0
      ? [...initialData.tags]
      : [""];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-background/90 p-4 md:items-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.97, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.97, opacity: 0, y: 16 }}
          onClick={(event) => event.stopPropagation()}
          className="relative my-4 max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-border bg-card shadow-none"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 border border-border p-2 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>

          <div className="p-6 md:p-8">
            <h2 className="mb-2 font-serif text-3xl font-semibold text-foreground">
              {initialData ? "Edit Project" : "Add New Project"}
            </h2>
            <p className="mb-6 text-sm text-muted-foreground">
              Add cover media, a full gallery, and case study details for the
              project page.
            </p>

            <Formik
              initialValues={{
                title: initialData?.title || "",
                description: initialData?.description || "",
                longDescription: initialData?.longDescription || "",
                img: initialData?.img || (null as File | string | null),
                category: Array.isArray(initialData?.category)
                  ? initialData.category
                  : initialData?.category
                    ? [initialData.category]
                    : [],
                tags: initialTags,
                liveUrl: initialData?.liveUrl || "",
                githubUrl: initialData?.githubUrl || "",
                role: initialData?.role || "",
                client: initialData?.client || "",
                year: initialData?.year || "",
                duration: initialData?.duration || "",
                status: initialData?.status || "",
                featured: Boolean(initialData?.featured),
                features: initialFeatures,
                results: initialResults,
              }}
              validationSchema={projectSchema}
              enableReinitialize
              onSubmit={async (values, { setSubmitting }) => {
                setSubmissionError("");
                setUploadStatus("");

                try {
                  // Upload cover if it is a new File
                  let imageUrl = values.img;
                  if (values.img instanceof File) {
                    setUploadStatus("Uploading cover…");
                    imageUrl = await uploadFile(values.img);
                  }

                  if (!imageUrl) {
                    throw new Error("Cover image is required");
                  }

                  // Upload gallery Files in parallel, keep existing URLs
                  const fileItems = galleryFiles.filter(
                    (item): item is File => item instanceof File,
                  );
                  const existingItems = galleryFiles.filter(
                    (item): item is FileMetadata => !(item instanceof File),
                  );

                  let uploadedGallery: string[] = [];
                  if (fileItems.length > 0) {
                    setUploadStatus(
                      `Uploading ${fileItems.length} gallery item${
                        fileItems.length > 1 ? "s" : ""
                      }…`,
                    );
                    uploadedGallery = await Promise.all(
                      fileItems.map((file) => uploadFile(file)),
                    );
                  }

                  const galleryUrls = [
                    ...existingItems.map((item) => item.url),
                    ...uploadedGallery,
                  ].filter(Boolean);

                  setUploadStatus("Saving project…");

                  const projectData = {
                    title: values.title.trim(),
                    description: values.description.trim(),
                    longDescription: values.longDescription.trim(),
                    img: imageUrl as string,
                    images: galleryUrls,
                    category: values.category,
                    tags: values.tags
                      .map((tag) => tag.trim())
                      .filter(Boolean),
                    liveUrl: values.liveUrl?.trim() || null,
                    githubUrl: values.githubUrl?.trim() || null,
                    role: values.role.trim(),
                    client: values.client.trim(),
                    year: values.year.trim(),
                    duration: values.duration.trim(),
                    status: values.status,
                    featured: Boolean(values.featured),
                    features: values.features
                      .map((feature) => feature.trim())
                      .filter(Boolean),
                    results: values.results
                      .map((result) => ({
                        label: result.label.trim(),
                        value: result.value.trim(),
                      }))
                      .filter((result) => result.label || result.value),
                    gradient: initialData?.gradient || "bg-[#1a1a1a]",
                  };

                  const method = initialData ? "PUT" : "POST";
                  const body = initialData
                    ? { id: initialData.id, ...projectData }
                    : projectData;

                  const res = await fetch("/api/projects", {
                    method,
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(body),
                  });
                  const data = await res.json();

                  if (data.success) {
                    onSuccess();
                    onClose();
                  } else {
                    setSubmissionError(data.message || "Failed to save project");
                  }
                } catch (error) {
                  setSubmissionError(
                    error instanceof Error
                      ? error.message
                      : "Network error. Please try again.",
                  );
                } finally {
                  setUploadStatus("");
                  setSubmitting(false);
                }
              }}
            >
              {({ values, setFieldValue, isSubmitting }) => (
                <Form className="space-y-7">
                  {/* Basics */}
                  <div className="space-y-5">
                    <p className="editorial-label text-muted-foreground">
                      01 — Basics
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          Project Title
                        </label>
                        <Field
                          name="title"
                          className="modal-input"
                          placeholder="e.g. AI Portfolio"
                        />
                        <ErrorMessage
                          name="title"
                          component="div"
                          className="mt-1 text-xs text-destructive"
                        />
                      </div>
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          Category
                        </label>
                        <MultiSelect
                          options={categories.map((cat) => ({
                            value: cat.name,
                            label: cat.name,
                          }))}
                          selected={values.category}
                          onChange={(selected) =>
                            setFieldValue("category", selected)
                          }
                          placeholder="Select categories…"
                          isLoading={isLoadingCategories}
                        />
                        <ErrorMessage
                          name="category"
                          component="div"
                          className="mt-1 text-xs text-destructive"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="editorial-label mb-1 block text-muted-foreground">
                        Short Description
                      </label>
                      <Field
                        as="textarea"
                        name="description"
                        rows={2}
                        className="modal-input resize-none"
                        placeholder="One or two lines shown on cards and listings…"
                      />
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="mt-1 text-xs text-destructive"
                      />
                    </div>

                    <div>
                      <label className="editorial-label mb-1 block text-muted-foreground">
                        Long Description{" "}
                        <span className="normal-case tracking-normal">
                          (project detail page — separate paragraphs with a
                          blank line)
                        </span>
                      </label>
                      <Field
                        as="textarea"
                        name="longDescription"
                        rows={5}
                        className="modal-input resize-y"
                        placeholder="The problem, your approach, and the solution. Leave a blank line between paragraphs."
                      />
                    </div>
                  </div>

                  {/* Media */}
                  <div className="space-y-5 border-t border-border pt-6">
                    <p className="editorial-label text-muted-foreground">
                      02 — Media (Images & GIFs)
                    </p>

                    <div>
                      <label className="editorial-label mb-1 block text-muted-foreground">
                        Cover Image / GIF
                      </label>
                      <GalleryUpload
                        key={`cover-${initialData?.id || "new"}`}
                        maxFiles={1}
                        multiple={false}
                        maxSize={10 * 1024 * 1024}
                        accept="image/png,image/jpeg,image/webp,image/gif,image/*"
                        initialFiles={coverMetadata}
                        onFilesChange={(files) => {
                          if (files.length > 0) {
                            const fileWithPreview = files[0];
                            if (fileWithPreview.file instanceof File) {
                              if (values.img !== fileWithPreview.file) {
                                setFieldValue("img", fileWithPreview.file);
                              }
                            }
                          } else if (values.img !== null) {
                            setFieldValue("img", null);
                          }
                        }}
                        className="w-full"
                      />
                      <ErrorMessage
                        name="img"
                        component="div"
                        className="mt-1 text-xs text-destructive"
                      />
                    </div>

                    <div>
                      <label className="editorial-label mb-1 block text-muted-foreground">
                        Gallery Images & GIFs{" "}
                        <span className="normal-case tracking-normal">
                          (optional — multiple files supported)
                        </span>
                      </label>
                      <GalleryUpload
                        key={`gallery-${initialData?.id || "new"}`}
                        maxFiles={12}
                        multiple
                        maxSize={10 * 1024 * 1024}
                        accept="image/png,image/jpeg,image/webp,image/gif,image/*"
                        initialFiles={buildInitialGallery(initialData)}
                        onFilesChange={(files) => {
                          const next = files.map((fileItem) => fileItem.file);
                          if (fileItemIdsChanged(galleryFiles, next)) {
                            setGalleryFiles(next);
                          }
                        }}
                        className="w-full"
                      />
                      <p className="mt-2 text-[11px] text-muted-foreground">
                        GIFs animate automatically in cards, the project page,
                        and the gallery lightbox.
                      </p>
                    </div>
                  </div>

                  {/* Case study meta */}
                  <div className="space-y-5 border-t border-border pt-6">
                    <p className="editorial-label text-muted-foreground">
                      03 — Case Study Details
                    </p>

                    <div className="grid gap-4 md:grid-cols-3">
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          Your Role
                        </label>
                        <Field
                          name="role"
                          className="modal-input"
                          placeholder="Full-Stack Developer"
                        />
                      </div>
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          Client
                        </label>
                        <Field
                          name="client"
                          className="modal-input"
                          placeholder="Client or company"
                        />
                      </div>
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          Year
                        </label>
                        <Field
                          name="year"
                          className="modal-input"
                          placeholder="2026"
                        />
                      </div>
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          Timeline
                        </label>
                        <Field
                          name="duration"
                          className="modal-input"
                          placeholder="6 weeks"
                        />
                      </div>
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          Status
                        </label>
                        <Field
                          as="select"
                          name="status"
                          className="modal-input appearance-none"
                        >
                          {statusOptions.map((status) => (
                            <option
                              key={status || "none"}
                              value={status}
                              className="bg-background"
                            >
                              {status || "Not set"}
                            </option>
                          ))}
                        </Field>
                      </div>
                      <div className="flex items-end pb-2">
                        <label className="flex cursor-pointer items-center gap-3 text-sm text-foreground">
                          <input
                            type="checkbox"
                            checked={values.featured}
                            onChange={(event) =>
                              setFieldValue("featured", event.target.checked)
                            }
                            className="size-4 accent-white"
                          />
                          Feature on homepage
                        </label>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <label className="editorial-label mb-2 block text-muted-foreground">
                        Key Features
                      </label>
                      <FieldArray name="features">
                        {({ push, remove }) => (
                          <div className="space-y-2">
                            {values.features.map((_, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <span className="editorial-label w-6 shrink-0 text-muted-foreground">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <Field
                                  name={`features.${index}`}
                                  className="modal-input flex-1"
                                  placeholder="e.g. Real-time order tracking"
                                />
                                {values.features.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    className="border border-border p-2 text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                                    title="Remove feature"
                                  >
                                    <Trash2 className="size-3.5" />
                                  </button>
                                )}
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => push("")}
                              className="editorial-label flex items-center gap-1 pt-1 text-muted-foreground hover:text-foreground"
                            >
                              <Plus className="size-3" /> Add Feature
                            </button>
                          </div>
                        )}
                      </FieldArray>
                    </div>

                    {/* Results / metrics */}
                    <div>
                      <label className="editorial-label mb-2 block text-muted-foreground">
                        Results / Metrics{" "}
                        <span className="normal-case tracking-normal">
                          (optional — value + label, e.g. “40%” + “Faster
                          checkout”)
                        </span>
                      </label>
                      <FieldArray name="results">
                        {({ push, remove }) => (
                          <div className="space-y-2">
                            {values.results.map((_, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <Field
                                  name={`results.${index}.value`}
                                  className="modal-input w-28 shrink-0"
                                  placeholder="40%"
                                />
                                <Field
                                  name={`results.${index}.label`}
                                  className="modal-input flex-1"
                                  placeholder="Faster checkout"
                                />
                                {values.results.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    className="border border-border p-2 text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                                    title="Remove result"
                                  >
                                    <Trash2 className="size-3.5" />
                                  </button>
                                )}
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => push({ label: "", value: "" })}
                              className="editorial-label flex items-center gap-1 pt-1 text-muted-foreground hover:text-foreground"
                            >
                              <Plus className="size-3" /> Add Result
                            </button>
                          </div>
                        )}
                      </FieldArray>
                    </div>
                  </div>

                  {/* Links + tags */}
                  <div className="space-y-5 border-t border-border pt-6">
                    <p className="editorial-label text-muted-foreground">
                      04 — Links & Tags
                    </p>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          Live Demo URL (Optional)
                        </label>
                        <Field
                          name="liveUrl"
                          className="modal-input"
                          placeholder="https://..."
                        />
                        <ErrorMessage
                          name="liveUrl"
                          component="div"
                          className="mt-1 text-xs text-destructive"
                        />
                      </div>
                      <div>
                        <label className="editorial-label mb-1 block text-muted-foreground">
                          GitHub URL (Optional)
                        </label>
                        <Field
                          name="githubUrl"
                          className="modal-input"
                          placeholder="https://github.com/..."
                        />
                        <ErrorMessage
                          name="githubUrl"
                          component="div"
                          className="mt-1 text-xs text-destructive"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="editorial-label mb-2 block text-muted-foreground">
                        Tech Stack Tags
                      </label>
                      <FieldArray name="tags">
                        {({ push, remove }) => (
                          <div className="flex flex-wrap gap-2">
                            {values.tags.map((_, index) => (
                              <div key={index} className="group relative">
                                <Field
                                  name={`tags.${index}`}
                                  className="w-28 border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                                  placeholder="Tag"
                                />
                                {values.tags.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => remove(index)}
                                    className="absolute -right-1 -top-1 border border-destructive bg-background p-0.5 text-destructive opacity-0 transition-opacity group-hover:opacity-100"
                                  >
                                    <X className="size-3" />
                                  </button>
                                )}
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => push("")}
                              className="flex items-center gap-1 border border-dashed border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                            >
                              <Plus className="size-3" /> Add
                            </button>
                          </div>
                        )}
                      </FieldArray>
                      <ErrorMessage
                        name="tags"
                        component="div"
                        className="mt-1 text-xs text-destructive"
                      />
                    </div>
                  </div>

                  {uploadStatus && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Loader2 className="size-3.5 animate-spin" />
                      {uploadStatus}
                    </div>
                  )}

                  {submissionError && (
                    <div className="border border-destructive/50 bg-background p-3 text-sm text-destructive">
                      {submissionError}
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="editorial-button"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            data-icon="inline-start"
                            className="animate-spin"
                          />
                          Saving...
                        </>
                      ) : initialData ? (
                        "Update Project"
                      ) : (
                        "Add Project"
                      )}
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function fileItemIdsChanged(
  previous: (File | FileMetadata)[],
  next: (File | FileMetadata)[],
): boolean {
  if (previous.length !== next.length) return true;
  return previous.some((item, index) => {
    const other = next[index];
    if (item instanceof File || other instanceof File) return item !== other;
    return item.url !== other.url || item.id !== other.id;
  });
}
