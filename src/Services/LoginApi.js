import axios from "axios";

export async function signIn(userData) {
  try {
    const { data } = await axios.post(
      "https://route-posts.routemisr.com/users/signin",
      userData,
    );
    return data;
  } catch (error) {
    return error.response.data;
  }
}

// https://route-posts.routemisr.com/users/profile-data
export async function getLoggedUser() {
  try {
    const { data } = await axios.get(
      "https://route-posts.routemisr.com/users/profile-data",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    return data;
  } catch (error) {
    return error;
  }
}
