import axios from "axios";

export async function CreateMyComment(content, postId, image) {
  if (!postId) {
    console.error("Cannot create comment: postId is missing!");
    return { success: false, message: "Post ID is missing" };
  }

  try {
    console.log("========== CREATE COMMENT ==========");
    console.log("Post ID:", postId);
    console.log("Content:", content);
    console.log("Token:", localStorage.getItem("token"));

    const formData = new FormData();
    formData.append("content", content);

    if (image) {
      formData.append("image", image);
      console.log("Image Added:", image.name);
    }

    const { data } = await axios.post(
      `https://route-posts.routemisr.com/posts/${postId}/comments`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );

    console.log("Response:", data);
    console.log("====================================");

    return data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    console.error("Create Comment Error:", message);

    return { success: false, message };
  }
}

// delete comment
export async function DeleteMyComment(postId, commentId) {
  try {
    const { data } = await axios.delete(
      `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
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
