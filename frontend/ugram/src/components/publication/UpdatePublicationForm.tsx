import { Chip, DialogBody, DialogFooter, Input, Textarea } from "@material-tailwind/react";
import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { useState } from "react";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { UButton } from "@/components/system/UButton.tsx";
import { useModal } from "@/contexts/ModalContext.tsx";
import { useUpdatePublication } from "@/hooks/publications/UseUpdatePublication.tsx";

interface Props {
  publication: PublicationSchema;
}

function UpdatePublicationForm(props: Props) {
  const [description, setDescription] = useState(props.publication.description);
  const [currentTag, setCurrentTag] = useState<string>("");
  const [tagList, setTagList] = useState<TagSchema[]>(props.publication.tags);
  const [currentMention, setCurrentMention] = useState("");
  const [mentionList, setMentionList] = useState<MentionSchema[]>(props.publication.mentions);

  const { mutate, isError } = useUpdatePublication();
  const { closeModal } = useModal();

  const updatePublication = () => {
    const updatedPublication: PublicationSchema = {
      ...props.publication,
      description: description,
      tags: tagList,
      mentions: mentionList,
    };
    mutate({ publication: updatedPublication });
    if (!isError) {
      closeModal();
    }
  };

  const storeTag = () => {
    if (currentTag !== "") {
      const newTag: TagSchema = { id: "", name: currentTag };
      setTagList([...tagList, newTag]);
      setCurrentTag("");
    }
  };
  const storeMention = () => {
    if (currentMention !== "") {
      const newMention: MentionSchema = {
        id: "",
        mentionedUserId: crypto.randomUUID(),
        username: currentMention,
      };
      setMentionList([...mentionList, newMention]);
      setCurrentMention("");
    }
  };

  return (
    <>
      <DialogBody>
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
        <UButton onClick={updatePublication} text="Update" />
      </DialogFooter>
    </>
  );
}

export { UpdatePublicationForm };
