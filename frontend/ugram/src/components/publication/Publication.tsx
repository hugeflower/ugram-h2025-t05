import { PublicationMentions } from "@/components/publication/PublicationMentions.tsx";
import { PublicationTags } from "@/components/publication/PublicationTags.tsx";
import "@/assets/styles/publication.css";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { useGetPicture } from "@/hooks/picture/UseGetPicture.tsx";

interface Props {
  publication: PublicationSchema;
}

function Publication(props: Props) {
  const { data: imageUrl } = useGetPicture(props.publication.pictureUrl);
  return (
    <>
      <div>
        <img
          src={imageUrl}
          alt={props.publication.description}
          className={"rounded-3xl"}
        />
      </div>
      <div
        className={
          "flex justify-between text-amber-50 font-[Roboto] font-normal text-xs p-1"
        }
      >
        <span>Carson Sinclair</span>
        <span>{props.publication.creationDate}</span>
      </div>
      <div className={"pl-1 text-amber-50 font-[Roboto] font-normal text-md "}>
        {props.publication.description}
      </div>
      <div className={"pl-1"}>
        <PublicationMentions mentions={props.publication.mentions} />
      </div>
      <div className={"pl-1"}>
        <PublicationTags tags={props.publication.tags} />
      </div>
    </>
  );
}

export { Publication };
