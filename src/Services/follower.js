import axios from "axios";

export const followUser = async (userId) => {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(
      `https://route-posts.routemisr.com/users/${userId}/follow`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return data;
  } catch (err) {
    console.error("Follow/Unfollow Error:", err.response?.data);
    throw err;
  }
};
