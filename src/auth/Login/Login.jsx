import React, { useState, useContext } from "react";
import { Button, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SchemaLogin } from "../../Schema/SchemaLogin";
import { signIn } from "../../Services/LoginApi";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";
import toast from "react-hot-toast";

export default function Login() {
  const { setUserToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const [apiError, setapiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(SchemaLogin),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  async function submitForm(userData) {
    setIsLoading(true);
    console.log("submit", userData);

    const response = await signIn(userData);
    console.log("LOGIN RESPONSE:", response);

    if (response.success) {
      localStorage.setItem("token", response.data.token);
      setUserToken(response.data.token);

      toast.success(response.message || "Login Successful");

      navigate("/home");
    } else {
      toast.error(response.message || "Login failed");
      setapiError(response.data?.error);
    }

    setIsLoading(false);
  }

  return (
    <div className="bg-linear-to-r from-gray-800 via-purple-900 to-sky-600 min-h-screen text-center flex justify-center items-center">
      <div className="w-full mx-20 sm:w-1/2 md:w-1/3 m-auto shadow p-5 bg-linear-to-r from-purple-400 from-10% via-sky-300 via-40% to-emerald-500 to-90% rounded-3xl">
        <h2 className="text-sky-900 text-shadow-cyan-950 shadow-2xl font-bold text-3xl my-4">
          Login Now
        </h2>

        <form onSubmit={handleSubmit(submitForm)}>
          <div className="flex flex-col gap-4">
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
          </div>

          {apiError ? <p className="text-red-500 p-2">{apiError}</p> : null}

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
            Doesn't have an account?
            <Link className="text-sky-700 ps-2 font-semibold" to="/register">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

