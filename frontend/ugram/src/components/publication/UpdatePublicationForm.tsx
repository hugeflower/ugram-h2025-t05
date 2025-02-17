import { Chip, DialogBody, DialogFooter } from "@material-tailwind/react";
import { ChangeEvent, FormEvent, useState } from "react";
import { UpdatePublicationInput, UpdatePublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { UButton } from "@/components/system/UButton.tsx";
import { useModal } from "@/contexts/ModalContext.tsx";
import { useUpdatePublication } from "@/hooks/publications/UseUpdatePublication.tsx";
import { CreateTagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { CreateMentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { InputButton } from "@/components/system/InputButton.tsx";
import { TextInput } from "@/components/inputs/TextInput.tsx";

interface Props {
  defaultValues: UpdatePublicationInput;
  publicationId: string;
}

function UpdatePublicationForm({ defaultValues, publicationId }: Props) {
  defaultValues = defaultValues ?? { description: "", tags: [], mentions: [] };
  const [formData, setFormData] = useState(defaultValues);
  const [errors, setErrors] = useState<Partial<Record<keyof UpdatePublicationInput, string>>>({});
  const [currentTag, setCurrentTag] = useState<string>("");
  const [currentMention, setCurrentMention] = useState("");
  const { mutate } = useUpdatePublication();
  const { closeModal } = useModal();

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
      if (currentErrors[event.target.name as keyof UpdatePublicationInput]) {
        const newErrors = { ...currentErrors };
        delete newErrors[event.target.name as keyof UpdatePublicationInput];
        return newErrors;
      }
      return currentErrors;
    });
  }

  function handleSubmit(event: FormEvent) {
    if (validateFields(event)) {
      mutate({ body: formData, publicationId: publicationId });
      closeModal();
    }
  }

  function validateFields(event: FormEvent): boolean {
    event.preventDefault();
    const result = UpdatePublicationSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Partial<Record<keyof UpdatePublicationInput, string>> = {};
      result.error.errors.forEach((error) => {
        if (error.path.length > 0) {
          newErrors[error.path[0] as keyof UpdatePublicationInput] = error.message;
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
        <UButton onClick={handleSubmit} text="Update" disabled={Object.keys(errors).length > 0} />
      </DialogFooter>
    </>
  );
}

export { UpdatePublicationForm };
