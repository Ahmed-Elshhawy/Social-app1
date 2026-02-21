import axios from "axios";

export async function GetAllPosts() {
  try {
    let { data } = await axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      params: {
        limit: 20,
        sort: "-createdAt",
      },
    });
    return data;
  } catch (error) {
    return error;
  }
}

export async function GetSinglePost(postId) {
  try {
    let { data } = await axios.get(
      `https://route-posts.routemisr.com/posts/${postId}`,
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

// create post
export async function createMyPost(formData) {
  try {
    let { data } = await axios.post(
      "https://route-posts.routemisr.com/posts",
      formData,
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

// user posts

export async function getUserPosts(userId) {
  try {
    let { data } = await axios.get(
      `https://route-posts.routemisr.com/users/${userId}/posts`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching user posts:", error);
    return {
      success: false,
      data: null,
      error: error.response?.data || error.message,
    };
  }
}

// update post
// https://route-posts.routemisr.com/posts/${postId}
export async function updateMyPost(formData, postId) {
  try {
    let { data } = await axios.put(
      `https://route-posts.routemisr.com/posts/${postId}`,
      formData,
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

// like unlike post

export async function toggleLike(postId, token) {
  try {
    const response = await axios.put(
      `https://route-posts.routemisr.com/posts/${postId}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    return response.data;
  } catch (error) {
    console.error(
      "Error liking/unliking post:",
      error.response?.data || error.message,
    );
    return null;
  }
}

// share
export const sharePost = async (postId, token, message) => {
  try {
    const response = await axios.post(
      `https://route-posts.routemisr.com/posts/${postId}/share`,
      { body: message },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );

    console.log("Post shared successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error sharing post:", error.response?.data || error.message);
    return { success: false, error: error.response?.data || error.message };
  }
};
// delete post

export const deletePost = async (postId, token) => {
  try {
    const response = await axios.delete(
      `https://route-posts.routemisr.com/posts/${postId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );

    console.log("Post deleted successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "Error deleting post:",
      error.response?.data || error.message,
    );
    return { success: false, error: error.response?.data || error.message };
  }
};
