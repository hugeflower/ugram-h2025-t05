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

type UpdateUserSchema = {
  email: string;
  lastName: string;
  firstName: string;
  phoneNumber: string;
};

export { UserSchema, UpdateUserSchema };
