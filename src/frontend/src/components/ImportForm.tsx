import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import type { CreateListingArgs, Listing } from "../backend.d.ts";
import {
  type UploadableFile,
  useCreateListing,
} from "../hooks/useCreateListing";
import { ImageUploadZone } from "./ImageUploadZone";
import { CarAnimation } from "./animations/CarAnimation";
import { ClockAnimation } from "./animations/ClockAnimation";
import { LightningAnimation } from "./animations/LightningAnimation";

interface FormValues {
  title: string;
  description: string;
  price: string;
  sourceUrl: string;
}

type AnimationStep = "idle" | "lightning" | "clock" | "car" | "saving";

interface ImportFormProps {
  onCancel: () => void;
}

export function ImportForm({ onCancel }: ImportFormProps) {
  const navigate = useNavigate();
  const [files, setFiles] = useState<UploadableFile[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [animStep, setAnimStep] = useState<AnimationStep>("idle");

  const { mutateAsync: createListingWithImages, isPending } =
    useCreateListing();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { title: "", description: "", price: "", sourceUrl: "" },
  });

  const runAnimationSequence = useCallback(async (): Promise<void> => {
    return new Promise((resolve) => {
      // Step 1: Lightning — 0.4s
      setAnimStep("lightning");
      setTimeout(() => {
        // Step 2: Clock — 0.8s
        setAnimStep("clock");
        setTimeout(() => {
          // Step 3: Car — 0.6s
          setAnimStep("car");
          setTimeout(() => {
            setAnimStep("saving");
            resolve();
          }, 600);
        }, 800);
      }, 400);
    });
  }, []);

  const onSubmit = useCallback(
    async (values: FormValues) => {
      // Run cinematic animation first
      await runAnimationSequence();

      const listingArgs: CreateListingArgs = {
        title: values.title,
        description: values.description,
        price: values.price || undefined,
        sourceUrl: values.sourceUrl || undefined,
      };

      const onImageProgress = (fileId: string, progress: number) => {
        setProgressMap((prev) => ({ ...prev, [fileId]: progress }));
      };

      try {
        const created: Listing = await createListingWithImages({
          listing: listingArgs,
          files,
          onImageProgress,
        });
        setAnimStep("idle");
        await navigate({ to: `/listing/${created.id.toString()}` });
      } catch {
        setAnimStep("idle");
      }
    },
    [runAnimationSequence, createListingWithImages, files, navigate],
  );

  return (
    <>
      {/* Animation overlays */}
      <AnimatePresence>
        {animStep === "lightning" && <LightningAnimation active />}
      </AnimatePresence>
      <AnimatePresence>
        {animStep === "clock" && <ClockAnimation active />}
      </AnimatePresence>
      <AnimatePresence>
        {animStep === "car" && <CarAnimation active />}
      </AnimatePresence>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
        data-ocid="import-form"
        noValidate
      >
        {/* Title */}
        <div className="space-y-2">
          <Label
            htmlFor="title"
            className="font-display text-xs tracking-widest uppercase text-muted-foreground"
          >
            Title <span className="text-accent">*</span>
          </Label>
          <Input
            id="title"
            placeholder="e.g. Vintage 1982 DeLorean — Low Miles"
            className="neon-border-blue bg-card/50 focus:glow-blue-sm transition-smooth"
            data-ocid="input-title"
            {...register("title", {
              required: "Title is required",
              minLength: {
                value: 3,
                message: "Title must be at least 3 characters",
              },
            })}
          />
          {errors.title && (
            <p className="text-destructive text-xs mt-1" role="alert">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label
            htmlFor="description"
            className="font-display text-xs tracking-widest uppercase text-muted-foreground"
          >
            Description <span className="text-accent">*</span>
          </Label>
          <Textarea
            id="description"
            placeholder="Full listing description — copy from your original post or write it fresh..."
            rows={5}
            className="neon-border-blue bg-card/50 focus:glow-blue-sm transition-smooth resize-none"
            data-ocid="input-description"
            {...register("description", {
              required: "Description is required",
              minLength: {
                value: 10,
                message: "Description must be at least 10 characters",
              },
            })}
          />
          {errors.description && (
            <p className="text-destructive text-xs mt-1" role="alert">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Price */}
        <div className="space-y-2">
          <Label
            htmlFor="price"
            className="font-display text-xs tracking-widest uppercase text-muted-foreground"
          >
            Price <span className="text-muted-foreground/60">(optional)</span>
          </Label>
          <Input
            id="price"
            placeholder="e.g. $4,200 or Best Offer"
            className="neon-border-blue bg-card/50 focus:glow-blue-sm transition-smooth"
            data-ocid="input-price"
            {...register("price")}
          />
        </div>

        {/* Source URL */}
        <div className="space-y-2">
          <Label
            htmlFor="sourceUrl"
            className="font-display text-xs tracking-widest uppercase text-muted-foreground"
          >
            Listing URL{" "}
            <span className="text-muted-foreground/60">
              (optional — for future scraping)
            </span>
          </Label>
          <Input
            id="sourceUrl"
            type="url"
            placeholder="https://marketplace.example.com/listing/..."
            className="neon-border-blue bg-card/50 focus:glow-blue-sm transition-smooth"
            data-ocid="input-source-url"
            {...register("sourceUrl", {
              pattern: {
                value: /^(https?:\/\/)/,
                message:
                  "Must be a valid URL starting with http:// or https://",
              },
            })}
          />
          {errors.sourceUrl && (
            <p className="text-destructive text-xs mt-1" role="alert">
              {errors.sourceUrl.message}
            </p>
          )}
        </div>

        {/* Images */}
        <div className="space-y-2">
          <Label className="font-display text-xs tracking-widest uppercase text-muted-foreground">
            Images <span className="text-muted-foreground/60">(optional)</span>
          </Label>
          <ImageUploadZone
            files={files}
            onChange={setFiles}
            progressMap={progressMap}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-2">
          <Button
            type="submit"
            disabled={isPending || animStep !== "idle"}
            data-ocid="btn-submit-import"
            className="flex-1 font-display text-lg py-6 tracking-widest uppercase glow-yellow bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth border-accent/70 shadow-lg"
            style={{
              boxShadow:
                "0 0 20px oklch(0.88 0.19 84 / 0.5), 0 0 40px oklch(0.88 0.19 84 / 0.2)",
            }}
          >
            {animStep === "saving" ? (
              <span className="animate-pulse">Saving to timeline...</span>
            ) : (
              "⚡ Copy Past-e ⚡"
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isPending || animStep !== "idle"}
            data-ocid="btn-cancel-import"
            className="px-6 neon-border-blue transition-smooth"
          >
            Cancel
          </Button>
        </div>
      </form>
    </>
  );
}
