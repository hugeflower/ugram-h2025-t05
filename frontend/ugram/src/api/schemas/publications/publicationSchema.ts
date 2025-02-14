import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";

export type PublicationSchema = {
  id: string;
  userId: string;
  description: string;
  pictureUrl: string;
  tags: TagSchema[];
  mentions: MentionSchema[];
  creationDate: string;
};
