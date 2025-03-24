import { z } from "zod";

type CommentSchema = {
  id: string;
  ownerId: string;
  userName: string;
  content: string;
  creationDateTime: string;
};

const CreateCommentSchema = z.object({
  publicationId: z.string(),
  content: z.string().max(100, "Comment cannot exceed 100 characters"),
});

type CreateCommentInput = z.infer<typeof CreateCommentSchema>;

export type { CommentSchema, CreateCommentInput };
export { CreateCommentSchema };
