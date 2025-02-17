import { Chip, DialogBody, DialogFooter, Input, Textarea } from "@material-tailwind/react";
import {CreateTagSchema, TagSchema} from "@/api/schemas/publications/tagSchema.ts";
import {CreateMentionSchema, MentionSchema} from "@/api/schemas/publications/mentionSchema.ts";
import {FormEvent, useEffect, useState} from "react";
import { usePostPublication } from "@/hooks/publications/UsePostPublication.tsx";
import {
  CreatePublicationInput, CreatePublicationSchema
} from "@/api/schemas/publications/publicationSchema.ts";
import { UPictureDropZone } from "@/components/system/UPictureDropZone.tsx";
import { UButton } from "@/components/system/UButton.tsx";
import { useModal } from "@/contexts/ModalContext.tsx";

function PublicationCreationForm() {
  const [formData, setFormData] = useState<CreatePublicationInput>({});
  const [errors, setErrors] = useState<Partial<Record<keyof CreatePublicationInput, string>>>({});
  const [picture, setPicture] = useState<File | null>(null);
  const [picturePreview, setPicturePreview] = useState<string>("");
  const [currentTag, setCurrentTag] = useState<string>("");
  const [currentMention, setCurrentMention] = useState("");

  const { mutate } = usePostPublication();
  const { closeModal } = useModal();

  useEffect(() => {
    if (!picture) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPicturePreview(reader.result as string);
    };
    reader.readAsDataURL(picture);
  }, [picture]);

  function handleSubmit(event: FormEvent) {
    if (validateFields(event)) {
      mutate({ body: formData });
      closeModal();
    }
  }

  function validateFields(event: FormEvent): boolean {
    event.preventDefault();
    const result = CreatePublicationSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Partial<Record<keyof CreatePublicationInput, string>> = {};
      result.error.errors.forEach((error) => {
        if (error.path.length > 0) {
          newErrors[error.path[0] as keyof CreatePublicationInput] = error.message;
        }
      });
      setErrors(newErrors);
    }
    return result.success;
  }

  const storeTag = () => {
    if (currentTag !== "") {
      const tagValidationResult = CreateTagSchema.safeParse({ name: currentTag });

      if (!tagValidationResult.success) {
        const tagError = tagValidationResult.error.errors[0]?.message;
        setErrors((currentErrors) => ({
          ...currentErrors,
          tags: tagError,
        }));
        setCurrentTag("");
        return;
      }
      setFormData({ ...formData, tags: [...formData.tags, { name: currentTag }] });
      setCurrentTag("");
    }
  };

  const storeMention = () => {
    if (currentMention !== "") {
      const mentionValidationResult = CreateMentionSchema.safeParse({ mentionedUserId: "", username: currentMention });

      if (!mentionValidationResult.success) {
        const mentionError = mentionValidationResult.error.errors[0]?.message;
        setErrors((currentErrors) => ({
          ...currentErrors,
          mentions: mentionError,
        }));
        setCurrentMention("");
        return;
      }
      setFormData({ ...formData, mentions: [...formData.mentions, { mentionedUserId: crypto.randomUUID(), username: currentMention }] });
      setCurrentMention("");
    }
  };

  return (
    <>
      <DialogBody>
        <UPictureDropZone picturePreview={picturePreview}>
          <input id="dropzone-file" type="file" className="hidden" accept="image/jpeg" onChange={(e) => setPicture(e.target.files && e.target.files[0])} />
        </UPictureDropZone>
        <div className="relative flex m-3">
          <Textarea size="lg" label={"Description"} value={description} onChange={(e) => setDescription(e.target.value)} className="pr-20" />
        </div>
        <div className="relative flex m-3">
          <Input
            size="lg"
            label={"Hashtags"}
            value={currentTag}
            onChange={(e) => setCurrentTag(e.target.value)}
            className="pr-20"
            containerProps={{
              className: "min-w-0",
            }}
          />
          <UButton size="sm" text="Add" disabled={!currentTag} className="!absolute right-1 top-1 rounded" onClick={storeTag} />
        </div>
        <div className="relative flex m-3 gap-2">
          {tagList.map((tag: TagSchema) => (
            <Chip key={tag.id} value={tag.name} className="rounded-full" />
          ))}
        </div>
        <div className="relative flex m-3">
          <Input
            size="lg"
            label={"Mentions"}
            value={currentMention}
            onChange={(e) => setCurrentMention(e.target.value)}
            className="pr-20"
            containerProps={{ className: "min-w-0" }}
          />
          <UButton size="sm" text="Add" disabled={!currentMention} className="!absolute right-1 top-1 rounded" onClick={storeMention} />
        </div>
        <div className="relative flex m-3 gap-2">
          {mentionList.map((mention: MentionSchema) => (
            <Chip key={mention.id} value={mention.username} className="rounded-full" />
          ))}
        </div>
      </DialogBody>
      <DialogFooter>
        <UButton onClick={handleSubmit} text="Create" />
      </DialogFooter>
    </>
  );
}

export { PublicationCreationForm };
