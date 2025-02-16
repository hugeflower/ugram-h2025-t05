import { z } from "zod";

type UserSchema = {
  id: string;
  userName: string;
  email: string;
  lastName: string;
  firstName: string;
  phoneNumber: string;
  registrationDate: string;
  profilePictureUrl?: string;
};

const UpdateUserSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address").refine((value) => {return /^[a-z0-9]+\.[a-z0-9]+$/.test(value)},
  phoneNumber: z.string().refine((value) => {
    return value.replace(/\D/g, "").length === 10;
  }, "Phone number must be at least 10 digits"),
});

type UpdateUserInput = z.infer<typeof UpdateUserSchema>;

export type { UserSchema, UpdateUserInput };
export { UpdateUserSchema };
