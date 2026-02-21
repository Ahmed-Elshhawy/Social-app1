// Services/commentApi.js
import axios from "axios";

const BASE_URL = "https://route-posts.routemisr.com";

// addcoment
export async function addComment(content, postId, token) {
  try {
    const res = await axios.post(
      `${BASE_URL}/posts/${postId}/comments`,
      { content },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return res.data;
  } catch (err) {
    console.error("Add comment error:", err);
    return { success: false, message: "Failed to add comment" };
  }
}

// Like/Unlike
export function likeUnlikeComment(postId, commentId, token) {
  return axios.put(
    `${BASE_URL}/posts/${postId}/comments/${commentId}/like`,
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
}

// إضافة Reply
export async function createReply(postId, commentId, content, token) {
  try {
    const formData = new FormData();
    formData.append("content", content);

    const res = await axios.post(
      `${BASE_URL}/posts/${postId}/comments/${commentId}/replies`,
      formData,
      { headers: { Authorization: `Bearer ${token}` } },
    );

    return res.data;
  } catch (err) {
    console.error("Create reply error:", err);
    throw err;
  }
}

// getReplies
export async function getReplies(
  postId,
  commentId,
  token,
  page = 1,
  limit = 10,
) {
  try {
    const res = await axios.get(
      `${BASE_URL}/posts/${postId}/comments/${commentId}/replies?page=${page}&limit=${limit}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    return res.data.data?.replies || []; // تعديل حسب رد السيرفر
  } catch (err) {
    console.error("Get replies error:", err);
    return [];
  }
}
// // Services/commentApi.js
// import axios from "axios";

// const baseUrl = "https://your-api-url.com";

// export async function addComment(content, postId) {
//   try {
//     const response = await axios.post(`${baseUrl}/posts/${postId}/comments`, {
//       content,
//     });
//     return response.data;
//   } catch (error) {
//     console.error("Error adding comment:", error);
//     return { success: false, message: "Failed to add comment" };
//   }
// }

// // like

// const BASE_URL = "https://route-posts.routemisr.com";

// export function likeUnlikeComment(postId, commentId, token) {
//   return axios.put(
//     `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/like`,
//     {},
//     {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     },
//   );
// }
// // reply
// export function createReply(postId, commentId, content, token) {
//   const formData = new FormData();
//   formData.append("content", content);

//   return axios.post(
//     `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/replies`,
//     formData,
//     {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     },
//   );
// }
// // get coment reply
// export function getReplies(postId, commentId, token, page = 1) {
//   return axios.get(
//     `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}/replies?page=${page}&limit=10`,
//     {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     },
//   );
// }
