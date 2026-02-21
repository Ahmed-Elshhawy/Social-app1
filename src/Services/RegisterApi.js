import axios from "axios";

export async function signUp(userData) {
  try {
    const { data } = await axios.post(
      "https://route-posts.routemisr.com/users/signup",
      userData,
    );

    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Something went wrong",
    };
  }
}
