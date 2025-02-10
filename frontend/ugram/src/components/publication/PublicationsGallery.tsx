import { Publication } from "@/components/publication/Publication.tsx";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";

interface Props {
  publications: PublicationSchema[];
}

function PublicationsGallery(props: Props) {
  return [...props.publications].map(
    (_publication: PublicationSchema, i: number) => (
      <div className={"max-w-128"} key={i}>
        <Publication publication={_publication} />
      </div>
    ),
  );
}

export { PublicationsGallery };
