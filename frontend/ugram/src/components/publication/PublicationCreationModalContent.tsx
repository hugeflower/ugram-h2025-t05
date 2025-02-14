import { Button, Chip, DialogBody, DialogFooter, Input, Textarea, Typography } from "@material-tailwind/react";
import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { useEffect, useState } from "react";
import { usePostPublication } from "@/hooks/publications/UsePostPublication.tsx";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { useNavigate } from "react-router";

function PublicationCreationModalContent() {
  const [picture, setPicture] = useState<File | null>(null);
  const [picturePreview, setPicturePreview] = useState<string>("");
  const [description, setDescription] = useState("");
  const [currentTag, setCurrentTag] = useState<string>("");
  const [tagList, setTagList] = useState<TagSchema[]>([]);
  const [currentMention, setCurrentMention] = useState("");
  const [mentionList, setMentionList] = useState<MentionSchema[]>([]);

  const { mutate, isError } = usePostPublication();
  const navigate = useNavigate();

  useEffect(() => {
    if (!picture) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPicturePreview(reader.result as string);
    };
    reader.readAsDataURL(picture);
  }, [picture]);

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
    mutate({ publication: newPublication, picture: picture });
    if (!isError) {
      navigate("/Profile");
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
        <div className="relative flex m-6">
          <div className="w-full mb-5">
            {picture ? (
              <div className="flex flex-col items-center justify-center py-9 w-full border border-gray-300 border-dashed rounded-2xl cursor-pointer bg-gray-50">
                <img src={picturePreview} alt="Your image" className="flex-auto max-h-56 object-contain" />
              </div>
            ) : (
              <label
                htmlFor="dropzone-file"
                className="flex flex-col items-center justify-center py-9 w-full border border-gray-300 border-dashed rounded-2xl cursor-pointer bg-gray-50 "
              >
                <div className="mb-3 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <g id="Upload 02">
                      <path
                        id="icon"
                        d="M16.296 25.3935L19.9997 21.6667L23.7034 25.3935M19.9997 35V21.759M10.7404 27.3611H9.855C6.253 27.3611 3.33301 24.4411 3.33301 20.8391C3.33301 17.2371 6.253 14.3171 9.855 14.3171V14.3171C10.344 14.3171 10.736 13.9195 10.7816 13.4326C11.2243 8.70174 15.1824 5 19.9997 5C25.1134 5 29.2589 9.1714 29.2589 14.3171H30.1444C33.7463 14.3171 36.6663 17.2371 36.6663 20.8391C36.6663 24.4411 33.7463 27.3611 30.1444 27.3611H29.2589"
                        stroke="#4F46E5"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </g>
                  </svg>
                </div>
                <h2 className="text-center text-gray-400   text-xs font-normal leading-4 mb-1">JPG only, smaller than 15MB</h2>
                <h4 className="text-center text-gray-900 text-sm font-medium leading-snug">Drag and Drop your file here</h4>
                <input
                  id="dropzone-file"
                  type="file"
                  className="hidden"
                  accept="image/jpeg"
                  onChange={(e) => setPicture(e.target.files && e.target.files[0])}
                />
              </label>
            )}
          </div>
        </div>
        <Typography className="relative flex m-6 -mb-2" variant="h6">
          Description
        </Typography>
        <div className="relative flex m-6">
          <Textarea size="lg" label={"Description"} value={description} onChange={(e) => setDescription(e.target.value)} className="pr-20" />
        </div>
        <Typography className="relative flex m-6 -mb-2" variant="h6">
          Hashtags
        </Typography>
        <div className="relative flex m-6">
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
          <Button size="sm" color="black" disabled={!currentTag} className="!absolute right-1 top-1 rounded" onClick={storeTag}>
            Add
          </Button>
        </div>
        <div className="relative flex m-6 gap-2">
          {tagList.map((tag: TagSchema) => (
            <Chip key={tag.id} value={tag.name} className="rounded-full" />
          ))}
        </div>
        <Typography className="relative flex m-6 -mb-2" variant="h6">
          Mentions
        </Typography>
        <div className="relative flex m-6">
          <Input
            size="lg"
            label={"Mentions"}
            value={currentMention}
            onChange={(e) => setCurrentMention(e.target.value)}
            className="pr-20"
            containerProps={{ className: "min-w-0" }}
          />
          <Button size="sm" color="black" disabled={!currentMention} className="!absolute right-1 top-1 rounded" onClick={storeMention}>
            Add
          </Button>
        </div>
        <div className="relative flex m-6 gap-2">
          {mentionList.map((mention: MentionSchema) => (
            <Chip key={mention.id} value={mention.username} className="rounded-full" />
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
