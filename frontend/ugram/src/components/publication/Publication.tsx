import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { PublicationMentions } from "@/components/publication/PublicationMentions.tsx";
import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { PublicationTags } from "@/components/publication/PublicationTags.tsx";
import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import "@/assets/styles/publication.css";

const mentionTest1: MentionSchema = {
  id: "123",
  username: "@carsonCoolKid95",
  mentionnedUserId: "123",
};

const mentionTest2: MentionSchema = {
  id: "124",
  username: "@ananaBakerKid95",
  mentionnedUserId: "124",
};

const tagTest1: TagSchema = {
  id: "123",
  name: "#birds",
};

const tagTest2: TagSchema = {
  id: "124",
  name: "#sky",
};

const tagTest3: TagSchema = {
  id: "125",
  name: "#nature",
};

const publicationTest: PublicationSchema = {
  id: "123",
  userId: "123",
  description: "Ceci est une description de publication. Wow!",
  pictureUrl:
    "https://images.pexels.com/photos/30500555/pexels-photo-30500555/free-photo-of-plumage-eclatant-d-un-oiseau-a-taipei-taiwan.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  tags: [tagTest1, tagTest2, tagTest3],
  mentions: [mentionTest1, mentionTest2],
  creationDate: "08-02-2025",
};

function Publication() {
  return (
    <>
      <div>
        <img
          src={publicationTest.pictureUrl}
          alt={publicationTest.description}
          className={"rounded-3xl"}
        />
      </div>
      <div
        className={
          "flex justify-between text-amber-50 font-[Roboto] font-normal text-xs p-1"
        }
      >
        <span>Carson Sinclair</span>
        <span>{publicationTest.creationDate}</span>
      </div>
      <div className={"pl-1 text-amber-50 font-[Roboto] font-normal text-md "}>
        {publicationTest.description}
      </div>
      <div className={"pl-1"}>
        <PublicationMentions mentions={publicationTest.mentions} />
      </div>
      <div className={"pl-1"}>
        <PublicationTags tags={publicationTest.tags} />
      </div>
    </>
  );
}

export { Publication };
