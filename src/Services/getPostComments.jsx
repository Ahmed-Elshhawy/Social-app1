import axios from "axios";

export async function getPostComments(postId) {
  try {
    const { data } = await axios.get(
      `https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );

    if (data && data.success && data.data && data.data.comments) {
      return data.data.comments;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
}
