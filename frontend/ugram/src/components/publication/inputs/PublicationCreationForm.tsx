import { Chip, DialogBody, DialogFooter } from "@material-tailwind/react";
import { CreateTagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { CreateMentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useCreatePublication } from "@/hooks/publications/UseCreatePublication.tsx";
import { CreatePublicationInput, CreatePublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { UPictureDropZone } from "@/components/system/UPictureDropZone.tsx";
import { UButton } from "@/components/system/UButton.tsx";
import { useModal } from "@/contexts/ModalContext.tsx";
import { TextInput } from "@/components/inputs/TextInput.tsx";
import { InputButton } from "@/components/system/InputButton.tsx";
import ReactGA from "react-ga4";

function PublicationCreationForm() {
  const [formData, setFormData] = useState<CreatePublicationInput>({ description: "", tags: [], mentions: [] });
  const [errors, setErrors] = useState<Partial<Record<keyof CreatePublicationInput | "picture", string>>>({});
  const [picturePreview, setPicturePreview] = useState<string>("");
  const [currentTag, setCurrentTag] = useState<string>("");
  const [currentMention, setCurrentMention] = useState("");
  const [picture, setPicture] = useState<File | null>(null);

  const { mutate } = useCreatePublication();
  const { closeModal } = useModal();

  useEffect(() => {
    if (!picture) return;
    setErrors({ ...errors, picture: "" });
    const reader = new FileReader();
    reader.onloadend = () => {
      setPicturePreview(reader.result as string);
    };
    reader.readAsDataURL(picture);
  }, [picture]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    switch (event.target.name) {
      case "tags":
        setCurrentTag(event.target.value);
        break;
      case "mentions":
        setCurrentMention(event.target.value);
        break;
      default:
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    setErrors((currentErrors) => {
      if (currentErrors[event.target.name as keyof CreatePublicationInput]) {
        const newErrors = { ...currentErrors };
        delete newErrors[event.target.name as keyof CreatePublicationInput];
        return newErrors;
      }
      return currentErrors;
    });
  }

  function handleSubmit(event: FormEvent) {
    if (validateFields(event) && picture) {
      ReactGA.event({
        category: "Publication",
        action: "Success creating a publication",
      });
      mutate({ body: formData, picture: picture });
      closeModal();
    }
  }

  function validateFields(event: FormEvent): boolean {
    event.preventDefault();
    const result = CreatePublicationSchema.safeParse(formData);
    const newErrors: Partial<Record<keyof CreatePublicationInput | "picture", string>> = {};
    if (!picture) {
      newErrors["picture"] = "Please select a picture";
      setErrors(newErrors);
    }
    if (!result.success) {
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

  function removeTag(tagIndex: number) {
    const newArr = formData.tags.filter((_, i) => i !== tagIndex);
    setFormData({ ...formData, tags: newArr });
  }

  function removeMention(mentionIndex: number) {
    const newArr = formData.mentions.filter((_, i) => i !== mentionIndex);
    setFormData({ ...formData, mentions: newArr });
  }

  return (
    <>
      <DialogBody>
        <div className="mb-1 flex flex-col gap-4 w-full">
          {errors.picture && <span className="text-red-500">{errors.picture}</span>}
          <UPictureDropZone image={picturePreview} onChange={setPicture}>
            <input id="dropzone-file" type="file" className="hidden" accept="image/jpeg" onChange={(e) => setPicture(e.target.files && e.target?.files[0])} />
          </UPictureDropZone>
          <TextInput onChange={handleChange} value={formData.description} name="description" error={errors.description} fullWidth label="Description" />
          <InputButton onClick={storeTag} label={"Hashtags"} currentValue={currentTag} name="tags" onChange={handleChange} error={errors.tags} />
          <div className="relative flex gap-2">
            {formData.tags.map(({ name }, index) => (
              <Chip key={index} value={name} className="rounded-full" onClose={() => removeTag(index)} />
            ))}
          </div>
          <InputButton
            onClick={storeMention}
            label={"Mentions"}
            currentValue={currentMention}
            placeholder={"john.doe"}
            name="mentions"
            onChange={handleChange}
            error={errors.mentions}
          />
          <div className="relative flex gap-2">
            {formData.mentions.map(({ username }, index) => (
              <Chip key={index} value={username} className="rounded-full" onClose={() => removeMention(index)} />
            ))}
          </div>
        </div>
      </DialogBody>
      <DialogFooter>
        <UButton onClick={handleSubmit} text="Create" />
      </DialogFooter>
    </>
  );
}

export { PublicationCreationForm };
