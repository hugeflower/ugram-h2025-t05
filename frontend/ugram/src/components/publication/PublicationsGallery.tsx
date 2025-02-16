import { Publication } from "@/components/publication/Publication.tsx";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";

interface Props {
  publications: PublicationSchema[];
}

function PublicationsGallery(props: Props) {
  return (
    <div className={"flex flex-col lg:flex-row gap-8 justify-center items-start md:items-center lg:flex-wrap"}>
      {props.publications.map((item: PublicationSchema, i: number) => (
        <div className={"max-w-128 ml-4 mr-4 lg:ml-0 lg:mr:0"} key={i}>
          <Publication publication={item} />
        </div>
      ))}
    </div>
  );
}

export { PublicationsGallery };
