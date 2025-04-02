import { z } from "zod";

type CommentSchema = {
  id: string;
  userName: string;
  content: string;
  creationDateTime: string;
};

const CreateCommentSchema = z.object({
  publicationId: z.string(),
  content: z.string().min(1).max(100, "Comment cannot exceed 100 characters"),
});

const CreateCommentContentSchema = z.string().min(1).max(100, "Comment cannot exceed 100 characters");

type CreateCommentInput = z.infer<typeof CreateCommentSchema>;
type CreateCommentContentInput = z.infer<typeof CreateCommentContentSchema>;

export type { CommentSchema, CreateCommentInput, CreateCommentContentInput };
export { CreateCommentSchema, CreateCommentContentSchema };
