import React, { useEffect, useState } from "react";
import { getProfileData, uploadProfilePhoto } from "../../Services/profileApi";
import { getUserPosts } from "../../Services/PostApi";
import PostCard from "../../Card/PostCard";
import { FaCamera } from "react-icons/fa";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [uploadingProfile, setUploadingProfile] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);

  const fetchProfile = async () => {
    try {
      const res = await getProfileData();
      if (res.success) {
        let userData = res.data.user;

        const storedCover = localStorage.getItem("userCover");
        const storedPhoto = localStorage.getItem("userPhoto");

        if (storedCover) userData.cover = storedCover;
        if (storedPhoto) userData.photo = storedPhoto;

        setUser(userData);

        const postsRes = await getUserPosts(userData._id);
        if (postsRes?.data?.success) {
          setPosts(postsRes.data.data.posts);
        }
      }
    } catch (err) {
      console.error("Fetch Profile Error:", err);
    } finally {
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleProfilePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploadingProfile(true);
      const res = await uploadProfilePhoto(file);
      if (res.success) {
        localStorage.setItem("userPhoto", res.data.photo);
        setUser((prev) => ({ ...prev, photo: res.data.photo }));
      }
    } catch (err) {
      console.error("Profile Upload Error:", err);
    } finally {
      setUploadingProfile(false);
    }
  };

  const handleCoverChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploadingCover(true);
      const res = await uploadProfilePhoto(file);
      if (res.success) {
        localStorage.setItem("userCover", res.data.photo);
        setUser((prev) => ({ ...prev, cover: res.data.photo }));
      }
    } catch (err) {
      console.error("Cover Upload Error:", err);
    } finally {
      setUploadingCover(false);
    }
  };

  if (!user) return <p className="text-center mt-10">Loading Profile...</p>;

  return (
    <div className="container mx-auto">
      {/* 🔹 Cover Image */}
      <div className="relative w-full h-48 bg-gray-200 rounded-b-lg overflow-hidden">
        <img
          src={
            user.cover ||
            "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1350&q=80"
          }
          alt="cover"
          className="w-full h-full object-cover"
        />
        <label
          htmlFor="cover-upload"
          className="absolute bottom-3 left-3 bg-black bg-opacity-50 p-2 rounded-full cursor-pointer text-white flex items-center justify-center z-10"
          title="Change Cover"
        >
          {uploadingCover ? "Uploading..." : <FaCamera />}
        </label>
        <input
          type="file"
          id="cover-upload"
          accept="image/*"
          onChange={handleCoverChange}
          className="hidden"
        />
      </div>

      <div className="relative flex items-center justify-between -mt-16 px-5">
        <h2 className="text-3xl font-bold mt-10">{user.name}</h2>
        <div className="relative">
          <img
            src={user.photo}
            alt="profile"
            className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"
          />
          <label
            htmlFor="profile-upload"
            className="absolute bottom-0 right-2 bg-blue-500 text-white p-2 rounded-full cursor-pointer text-sm shadow z-10"
          >
            {uploadingProfile ? "Uploading..." : <FaCamera />}
          </label>
          <input
            type="file"
            id="profile-upload"
            accept="image/*"
            onChange={handleProfilePhotoChange}
            className="hidden"
          />
        </div>
      </div>

      <div className="mt-4 mb-8 px-5 text-gray-700">
        <div className="flex sm:flex-row gap-4 flex-col justify-center  text-center sm:gap-6 mt-3 text-2xl font-bold text-gray-800 border border-gray-400 py-3  mx-15 rounded-4xl  ">
          <p className="shadow-gray-500 shadow-2xl ">
            Followers: {user.followersCount}
          </p>

          <p className="shadow-gray-500 shadow-2xl ">
            Following: {user.followingCount}
          </p>

          <p className="shadow-gray-500 shadow-2xl ">
            Bookmarks: {user.bookmarksCount}
          </p>
        </div>
        <div className="mt-10">
          <p className="font-bold text-black text-3xl my-3">
            {" "}
            Special Details:
          </p>
          <p>Email: {user.email}</p>
          <p>
            Date of Birth: {new Date(user.dateOfBirth).toLocaleDateString()}
          </p>
          <p>Gender: {user.gender}</p>
        </div>
      </div>

      <hr className="border-gray-300 my-5" />

      {/* 🔹 البوستات */}
      <div className="px-5">
        {loadingPosts ? (
          <p className="text-center text-gray-500">Loading Posts...</p>
        ) : posts.length === 0 ? (
          <p className="text-center text-gray-500">No Posts Yet</p>
        ) : (
          posts.map((post) => <PostCard key={post._id} post={post} />)
        )}
      </div>
    </div>
  );
}
// import React, { useEffect, useState } from "react";
// import { getProfileData, uploadProfilePhoto } from "../../Services/profileApi";
// import { getUserPosts } from "../../Services/PostApi";
// import PostCard from "../../Card/PostCard";
// import { FaCamera } from "react-icons/fa";

// export default function Profile() {
//   const [user, setUser] = useState(null);
//   const [posts, setPosts] = useState([]);
//   const [loadingPosts, setLoadingPosts] = useState(true);
//   const [uploadingProfile, setUploadingProfile] = useState(false);
//   const [uploadingCover, setUploadingCover] = useState(false);

//   // 🔹 جلب بيانات البروفايل والبوستات
//   useEffect(() => {
//     getProfileData()
//       .then((res) => {
//         if (res.success) {
//           setUser(res.data.user);
//           return getUserPosts(res.data.user._id);
//         }
//       })
//       .then((res) => {
//         if (res?.data?.success) {
//           setPosts(res.data.data.posts);
//         }
//         setLoadingPosts(false);
//       })
//       .catch((err) => {
//         console.log(err);
//         setLoadingPosts(false);
//       });
//   }, []);

//   // 🔹 رفع صورة البروفايل
//   const handleProfilePhotoChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     try {
//       setUploadingProfile(true);
//       const res = await uploadProfilePhoto(file);
//       if (res.success) {
//         setUser((prev) => ({ ...prev, photo: res.data.photo }));
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setUploadingProfile(false);
//     }
//   };

//   // 🔹 رفع صورة الغلاف
//   const handleCoverChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     try {
//       setUploadingCover(true);
//       const res = await uploadProfilePhoto(file);
//       if (res.success) {
//         setUser((prev) => ({ ...prev, cover: res.data.photo }));
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setUploadingCover(false);
//     }
//   };

//   if (!user) return <p className="text-center mt-10">Loading Profile...</p>;

//   return (
//     <>
//       <div className="container mx-auto ">
//         {/* 🔹 Cover Image */}
//         <div className="relative w-full h-48 bg-gray-200 rounded-b-lg overflow-hidden">
//           <img
//             src={
//               user.cover ||
//               "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1350&q=80"
//             }
//             alt="cover"
//             className="w-full h-full object-cover"
//           />
//           {/* 🔹 أيقونة تغيير الغلاف */}
//           <label className="absolute bottom-3 left-4 bg-black bg-opacity-50 p-2 rounded-full cursor-pointer text-white">
//             {uploadingCover ? "Uploading..." : <FaCamera />}
//             <input
//               type="file"
//               accept="image/*"
//               onChange={handleCoverChange}
//               className="hidden"
//             />
//           </label>
//         </div>

//         {/* 🔹 Profile Image فوق الخلفية */}
//         <div className="relative w-full flex justify-between pe-10  -mt-16">
//           <div>
//             <h2 className="text-3xl font-bold mt-17 ps-10">{user.name}</h2>
//           </div>
//           <div className="relative">
//             <img
//               src={user.photo}
//               alt="profile"
//               className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"
//             />
//             {/* 🔹 أيقونة تغيير صورة البروفايل */}
//             <label className="absolute bottom-0 right-2 bg-blue-500 text-white p-2 rounded-full cursor-pointer text-sm shadow">
//               {uploadingProfile ? "Uploading..." : <FaCamera />}
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleProfilePhotoChange}
//                 className="hidden"
//               />
//             </label>
//           </div>
//         </div>

//         {/* 🔹 بيانات المستخدم */}
//         <div className="text-start ms-10 mt-4 mb-8">
//           {/* <p className="text-gray-500">@{user.username}</p> */}
//           <p className="text-gray-500">Email: {user.email}</p>
//           <p className="text-gray-500">
//             DateOfBirth: {new Date(user.dateOfBirth).toLocaleDateString()}
//           </p>
//           <p className="text-gray-500">Gender: {user.gender}</p>

//           <div className="flex justify-center gap-6 mt-3 text-2xl font-bold text-gray-800   ">
//             <span className="shadow-gray-500 shadow-2xl ">
//               Followers: {user.followersCount}
//             </span>
//             <span className="shadow-gray-500 shadow-2xl ">
//               Following: {user.followingCount}
//             </span>
//             <span className="shadow-gray-500 shadow-2xl ">
//               Bookmarks: {user.bookmarksCount}
//             </span>
//           </div>
//         </div>

//         <hr className="w-15/16 mx-auto mt-5" />
//         {/* 🔹 البوستات */}
//         <div>
//           {loadingPosts ? (
//             <p className="text-center text-gray-500">Loading Posts...</p>
//           ) : posts.length === 0 ? (
//             <p className="text-center text-gray-500">No Posts Yet</p>
//           ) : (
//             posts.map((post) => <PostCard key={post._id} post={post} />)
//           )}
//         </div>
//       </div>
//     </>
//   );
// }
// import React, { useContext, useEffect, useState } from "react";
// import { AuthContext } from "../../context/authContext";
// import { getUserPosts } from "../../Services/PostApi";
// import PostCard from "../../Card/PostCard";

// export default function Profile() {
//   const { userData } = useContext(AuthContext);
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     if (userData?.id) {
//       getUserPosts(userData.id)
//         .then((res) => {
//           console.log(res.data);

//           if (res.data.success) {
//             setPosts(res.data.data.posts);
//           }
//         })
//         .catch((err) => console.log(err));
//     }
//   }, [userData]);

//   return (
//     <div className="container mx-auto mt-5">
//       <div className="text-center mb-5">
//         <img
//           src={userData?.photo}
//           alt="profile"
//           className="w-24 h-24 rounded-full mx-auto"
//         />
//         <h2 className="text-xl font-bold mt-2">{userData?.name}</h2>
//         <p className="text-gray-500">{userData?.email}</p>
//       </div>

//       <div>
//         {posts.length === 0 ? (
//           <p className="text-center text-gray-500">Loading Posts......</p>
//         ) : (
//           posts.map((post) => <PostCard key={post._id} post={post} />)
//         )}
//       </div>
//     </div>
//   );
// }
