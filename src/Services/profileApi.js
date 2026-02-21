import axios from "axios";

const BASE_URL = "https://route-posts.routemisr.com";

// ✅ Get User Profile
export const getProfileData = async () => {
  try {
    const { data } = await axios.get(
      `https://route-posts.routemisr.com/users/profile-data`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );

    return data;
  } catch (error) {
    console.error("Profile Error:", error.response?.data);
    throw error;
  }
};

// رفع صورة (Profile أو Cover)
export const uploadProfilePhoto = async (file) => {
  try {
    const formData = new FormData();
    formData.append("photo", file);

    const { data } = await axios.put(
      "https://route-posts.routemisr.com/users/upload-photo",
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return data;
  } catch (error) {
    console.error("Upload Error:", error.response?.data);
    throw error;
  }
};

// // ✅ Upload Profile Photo
// export const uploadProfilePhoto = async (file) => {
//   try {
//     const formData = new FormData();
//     formData.append("photo", file);

//     const { data } = await axios.put(
//       "https://route-posts.routemisr.com/users/upload-photo",
//       formData,
//       {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       },
//     );

//     return data;
//   } catch (error) {
//     console.error("Upload Error:", error.response?.data);
//     throw error;
//   }
// };
