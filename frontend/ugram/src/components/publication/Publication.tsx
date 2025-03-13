import { PublicationMentions } from "@/components/publication/PublicationMentions.tsx";
import { PublicationTags } from "@/components/publication/PublicationTags.tsx";
import "@/assets/styles/publication.css";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { useGetPicture } from "@/hooks/picture/UseGetPicture.tsx";
import { PublicationOptionsMenu } from "@/components/publication/PublicationOptionsMenu.tsx";
import { Dialog, DialogBody } from "@material-tailwind/react";
import { useState } from "react";
import { useUser } from "@/contexts/UserContext.tsx";

interface Props {
  publication: PublicationSchema;
}

function Publication(props: Props) {
  const { data: pictureData } = useGetPicture(props.publication.pictureUrl);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(!open);

  return (
    <>
      <Dialog open={open} handler={handleOpen}>
        <DialogBody>
          <div>
            <img src={pictureData} alt={props.publication.description} className={"rounded-3xl w-full h-auto lg:max-h-screen object-cover"} />
          </div>
        </DialogBody>
      </Dialog>
      <div>
        <div className={"p-1 h-10"}>
          <div className="float-end">{props.publication.userId === useUser().userId && <PublicationOptionsMenu publication={props.publication} />}</div>
        </div>
        <div onClick={handleOpen} className={"aspect-square"}>
          <img src={pictureData} alt={props.publication.description} className={"rounded-3xl w-full h-full object-cover"} />
        </div>
        <div className={"flex justify-between text-amber-50 font-[Roboto] font-normal text-xs p-1"}>
          <span>{props.publication.username}</span>
          <span>{props.publication.creationDate.split("T")[0]}</span>
        </div>
        <div className={"pl-1 text-amber-50 font-[Roboto] font-normal text-md "}>{props.publication.description}</div>
        <div className={"pl-1"}>
          <PublicationMentions mentions={props.publication.mentions} />
        </div>
        <div className={"pl-1"}>
          <PublicationTags tags={props.publication.tags} />
        </div>
      </div>
    </>
  );
}

export { Publication };
