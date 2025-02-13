import {
  Button,
  Chip,
  DialogBody,
  DialogFooter,
  Input,
  Textarea,
} from "@material-tailwind/react";
import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { useState } from "react";
import { usePostPublication } from "@/hooks/publications/UsePostPublication.tsx";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";

function PublicationCreationModalContent() {
  const [picture, setPicture] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const [currentTag, setCurrentTag] = useState<string>("");
  const [tagList, setTagList] = useState<TagSchema[]>([]);
  const [currentMention, setCurrentMention] = useState("");
  const [mentionList, setMentionList] = useState<MentionSchema[]>([]);

  const postPublication = usePostPublication();

  const createPublication = () => {
    if (!picture) {
      alert("Please select a picture");
      return;
    }
    const newPublication: PublicationSchema = {
      creationDate: Date.now().toString(),
      description: description,
      id: "",
      mentions: mentionList,
      pictureUrl: "",
      tags: tagList,
      userId: "",
    };
    postPublication.mutate({ publication: newPublication, picture: picture });
  };

  const changePicture = ({ target }) => {
    setPicture(target);
  };
  const changeDescription = ({ target }) => {
    setDescription(target.value);
  };
  const changeTag = ({ target }) => {
    setCurrentTag(target.value);
  };
  const changeMention = ({ target }) => {
    setCurrentMention(target.value);
  };

  const storeTag = () => {
    const newTag: TagSchema = { id: "", name: currentTag };
    setTagList([...tagList, newTag]);
    setCurrentTag("");
  };
  const storeMention = () => {
    const newMention: MentionSchema = {
      id: "",
      mentionedUserId: "",
      username: currentMention,
    };
    setMentionList([...mentionList, newMention]);
    setCurrentMention("");
  };

  return (
    <>
      <DialogBody>
        <div className="relative flex m-6">
          <Input type={"file"} onChange={changePicture}></Input>
        </div>
        <div className="relative flex m-6">
          <Textarea
            label={"Description"}
            value={description}
            onChange={changeDescription}
            className="pr-20"
          />
        </div>
        <div className="relative flex m-6">
          <Input
            label={"Hashtags"}
            value={currentTag}
            onChange={changeTag}
            className="pr-20"
            containerProps={{
              className: "min-w-0",
            }}
          />
          <Button
            size="sm"
            color="black"
            disabled={!currentTag}
            className="!absolute right-1 top-1 rounded"
            onClick={storeTag}
          >
            Add
          </Button>
        </div>
        <div className="relative flex m-6 gap-2">
          {tagList.map((tag: TagSchema) => (
            <Chip key={tag.id} value={tag.name} className="rounded-full" />
          ))}
        </div>
        <div className="relative flex m-6">
          <Input
            label={"Mentions"}
            value={currentMention}
            onChange={changeMention}
            className="pr-20"
            containerProps={{ className: "min-w-0" }}
          />
          <Button
            size="sm"
            color="black"
            disabled={!currentMention}
            className="!absolute right-1 top-1 rounded"
            onClick={storeMention}
          >
            Add
          </Button>
        </div>
        <div className="relative flex m-6 gap-2">
          {mentionList.map((mention: MentionSchema) => (
            <Chip
              key={mention.id}
              value={mention.username}
              className="rounded-full"
            />
          ))}
        </div>
      </DialogBody>
      <DialogFooter>
        <Button onClick={createPublication}>Create</Button>
      </DialogFooter>
    </>
  );
}

export { PublicationCreationModalContent };
