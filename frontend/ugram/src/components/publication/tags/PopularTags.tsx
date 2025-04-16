import { useGetPopularTags } from "@/hooks/publications/useGetPopularTags.tsx";
import { PublicationTag } from "@/components/publication/tags/PublicationTag.tsx";
import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";

function PopularTags() {
  const { data } = useGetPopularTags(4);

  return (
    data && (
      <>
        <div className={"w-full flex flex-wrap justify-center items-center gap-1"}>
          <span className={"text-normal text-amber-50 mr-2"}>Tags trending : </span>
          {data.map((item: TagSchema, i: number) => (
            <PublicationTag tag={item} key={item.id ?? i} />
          ))}
        </div>
      </>
    )
  );
}

export { PopularTags };
