import React, { useState } from "react";
import { Select, SelectItem, Button, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Schema } from "../../Schema/Schema";
import { signUp } from "../../Services/RegisterApi";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(Schema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  async function submitForm(userData) {
    setIsLoading(true);
    setApiError(null);

    const response = await signUp(userData);
    console.log("SIGNUP RESPONSE:", response);

    if (response.success) {
      localStorage.setItem("token", response.data?.token);

      toast.success("Register Success");

      setTimeout(() => navigate("/"), 2000);
    } else {
      toast.error(response.message || "Registration failed");
      setApiError(response.message || "Registration failed");
    }

    setIsLoading(false);
  }

  return (
    <div className="bg-linear-to-r from-gray-800 via-purple-900 to-sky-600 min-h-screen text-center flex justify-center items-center">
      <div className="w-full mx-10 sm:w-1/2 md:w-1/3 m-auto shadow p-5 bg-linear-to-r from-purple-400 from-10% via-sky-300 via-40% to-emerald-500 to-90% rounded-3xl">
        <h2 className="text-sky-900 text-shadow-cyan-950 shadow-2xl font-bold text-3xl my-4">
          Register Now
        </h2>

        {successMessage && (
          <p className="bg-green-100 text-green-800 p-2 rounded mb-2 font-semibold">
            {successMessage}
          </p>
        )}

        <form onSubmit={handleSubmit(submitForm)}>
          <div className="flex flex-col gap-4">
            <Input
              errorMessage={errors.name?.message}
              isInvalid={Boolean(errors.name && touchedFields.name)}
              {...register("name")}
              label="Name"
              type="text"
            />

            <Input
              errorMessage={errors.email?.message}
              isInvalid={Boolean(errors.email && touchedFields.email)}
              {...register("email")}
              label="Email"
              type="email"
            />

            <Input
              errorMessage={errors.password?.message}
              isInvalid={Boolean(errors.password && touchedFields.password)}
              {...register("password")}
              label="Password"
              type="password"
            />

            <Input
              errorMessage={errors.rePassword?.message}
              isInvalid={Boolean(errors.rePassword && touchedFields.rePassword)}
              {...register("rePassword")}
              label="Re-Password"
              type="password"
            />

            <div className="sm:flex gap-3">
              <Input
                errorMessage={errors.dateOfBirth?.message}
                isInvalid={Boolean(
                  errors.dateOfBirth && touchedFields.dateOfBirth,
                )}
                className="w-full sm:w-1/2"
                label="DateOfBirth"
                {...register("dateOfBirth")}
                type="date"
              />

              <Select
                isInvalid={Boolean(errors.gender && touchedFields.gender)}
                errorMessage={errors.gender?.message}
                {...register("gender")}
                className="w-full sm:w-1/2 py-5 sm:py-0"
                label="Select Gender"
              >
                <SelectItem key="male">Male</SelectItem>
                <SelectItem key="female">Female</SelectItem>
              </Select>
            </div>

            {apiError && <p className="text-red-500 p-2">{apiError}</p>}

            <Button
              isLoading={isLoading}
              type="submit"
              className="w-full my-3 py-6 text-white text-2xl"
              color="primary"
              variant="shadow"
            >
              Submit
            </Button>

            <p>
              Do you have an account?
              <Link className="text-sky-700 ps-2 font-semibold" to="/">
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
