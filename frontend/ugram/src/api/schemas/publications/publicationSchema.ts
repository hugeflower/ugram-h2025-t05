import { MentionSchema, CreateMentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { TagSchema, CreateTagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { z } from "zod";
import { CommentSchema } from "@/api/schemas/publications/commentSchema.ts";
import { ReactionSchema } from "@/api/schemas/publications/reactionSchema.ts";

type PublicationSchema = {
  id: string;
  userId: string;
  username: string;
  description: string;
  pictureUrl: string;
  thumbnailUrl: string;
  tags: TagSchema[];
  mentions: MentionSchema[];
  comments: CommentSchema[];
  reactions: ReactionSchema[];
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

const SearchPublicationSchema = z
  .string()
  .regex(/^#?\w+$/, "Only # and alphanumeric characters  (max 20 characters).")
  .max(20)
  .min(0);

type UpdatePublicationInput = z.infer<typeof UpdatePublicationSchema>;
type CreatePublicationInput = z.infer<typeof CreatePublicationSchema>;
type SearchPublicationInput = z.infer<typeof SearchPublicationSchema>;

export type { PublicationSchema, UpdatePublicationInput, CreatePublicationInput, SearchPublicationInput };
export { UpdatePublicationSchema, CreatePublicationSchema, SearchPublicationSchema };
