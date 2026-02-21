import * as zod from "zod";

export const Schema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is required")
      .min(3, "Name min should contain 3 char")
      .max(10, "Name max should contain 10 char"),

    email: zod
      .string()
      .nonempty("Email rs required")
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "invalid email"
      ),
    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "password requires a minimum of 8 characters and at least one of each: uppercase letter, lowercase letter, digit, and special character"
      ),

    rePassword: zod.string().nonempty("repassword is required"),

    gender: zod.string().nonempty("gender is required"),
    dateOfBirth: zod.coerce.date({ required_error: "date is required" }).refine(
      (value) => {
        const birthYear = value.getFullYear();
        const currentYear = new Date().getFullYear();
        const userAge = currentYear - birthYear;
        return userAge >= 20;
      },
      {
        message: "age less than 20",
      }
    ),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "invalid repassword",
  });
