import { MentionSchema, CreateMentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { TagSchema, CreateTagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { z } from "zod";

type PublicationSchema = {
  id: string;
  userId: string;
  username: string;
  description: string;
  pictureUrl: string;
  tags: TagSchema[];
  mentions: MentionSchema[];
  creationDate: string;
};

const UpdatePublicationSchema = z.object({
  description: z.string().refine((value) => {
    return value.length < 100;
  }, "Description cannot exceed 100 characters"),
  tags: z.array(CreateTagSchema),
  mentions: z.array(CreateMentionSchema),
});

const CreatePublicationSchema = z.object({
  description: z.string().refine((value) => {
    return value.length < 100;
  }, "Description cannot exceed 100 characters"),
  tags: z.array(CreateTagSchema),
  mentions: z.array(CreateMentionSchema),
});

type UpdatePublicationInput = z.infer<typeof UpdatePublicationSchema>;
type CreatePublicationInput = z.infer<typeof CreatePublicationSchema>;

export type { PublicationSchema, UpdatePublicationInput, CreatePublicationInput };
export { UpdatePublicationSchema, CreatePublicationSchema };
