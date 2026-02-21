import React, { useContext, useState } from "react";
import UserImg from "../../assets/userImage.png";
import CommentDropDown from "../PostDropDown/CommentDropDown";
import { AuthContext } from "../../context/authContext";
import {
  createReply,
  likeUnlikeComment,
  getReplies,
} from "../../Services/commentAp";

export default function CommentCard({ comment, callback, postId }) {
  const { userData } = useContext(AuthContext);

  const [showReplies, setShowReplies] = useState(false);
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replies, setReplies] = useState([]);
  const [repliesCount, setRepliesCount] = useState(comment?.repliesCount || 0);
  const [likesCount, setLikesCount] = useState(comment?.likesCount || 0);
  const [liked, setLiked] = useState(comment?.liked || false);

  const loadReplies = async () => {
    if (!comment?._id) return;
    try {
      const data = await getReplies(postId, comment._id, userData?.token);
      if (Array.isArray(data)) setReplies(data);
    } catch (err) {
      console.log("Load replies error:", err);
    }
  };

  const handleReply = async () => {
    if (!replyText.trim()) return;
    if (!userData?.token) return alert("Login first");

    try {
      await createReply(postId, comment._id, replyText, userData.token);

      const newReply = {
        _id: new Date().getTime(),
        content: replyText,
        commentCreator: {
          name: userData.name || "Unknown",
          _id: userData._id || null,
          photo: userData.photo || UserImg,
        },
        createdAt: new Date().toISOString(),
        likesCount: 0,
        repliesCount: 0,
      };
      setReplies((prev) => [...(prev || []), newReply]);
      setRepliesCount((prev) => (prev || 0) + 1);
      setReplyText("");
      setShowReplies(true);
      setShowReplyInput(false);

      if (callback) callback();
    } catch (err) {
      console.log("Reply error:", err);
    }
  };

  const handleLike = async () => {
    if (!userData?.token) return alert("Login first");
    if (!comment?._id) return;

    try {
      await likeUnlikeComment(postId, comment._id, userData.token);
      setLiked((prev) => !prev);
      setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
      if (callback) callback();
    } catch (err) {
      console.log("Like/unlike error:", err);
    }
  };

  const toggleReplies = async () => {
    if (!showReplies) await loadReplies();
    setShowReplies((prev) => !prev);
  };

  if (!comment) return null;

  const creator = comment.commentCreator || {
    name: "Unknown",
    _id: null,
    photo: UserImg,
  };

  return (
    <div className="w-full flex flex-col border border-gray-300 rounded-2xl p-3 my-2">
      {/* التعليق الرئيسي */}
      <div className="flex items-start justify-between">
        <div className="flex">
          <img
            src={creator.photo || UserImg}
            className="w-10 h-10 rounded-full"
            alt={creator.name || "User"}
          />
          <div className="ml-3">
            <h3 className="font-semibold">{creator.name}</h3>
            <p className="text-xs text-gray-500">
              {comment.createdAt?.split(".")[0].replace("T", " ") || ""}
            </p>
            <p className="mt-1">{comment.content}</p>
          </div>
        </div>

        {/* زر الحذف */}
        {userData?._id && creator._id && userData._id === creator._id && (
          <CommentDropDown
            callback={callback}
            postId={postId}
            commentId={comment._id}
          />
        )}
      </div>

      {/* أزرار الإعجاب والرد */}
      <div className="flex gap-4 mt-2 text-sm text-gray-500 font-semibold">
        <button onClick={handleLike} className="hover:text-blue-600">
          {liked ? "❤️" : "Like"} ({likesCount})
        </button>

        <button
          onClick={() => setShowReplyInput((prev) => !prev)}
          className="hover:text-blue-600"
        >
          Reply ({repliesCount})
        </button>

        {repliesCount > 0 && (
          <button onClick={toggleReplies} className="hover:text-blue-600">
            {showReplies ? "Hide Replies" : "Show Replies"}
          </button>
        )}
      </div>

      {/* input للرد */}
      {showReplyInput && (
        <div className="mt-2 flex gap-2">
          <input
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write a reply..."
            className="border rounded px-2 py-1 flex-1"
          />
          <button
            onClick={handleReply}
            className="bg-blue-500 text-white px-3 rounded"
          >
            Send
          </button>
        </div>
      )}

      {/* الردود */}
      {showReplies && replies.length > 0 && (
        <div className="mt-2 ml-12 flex flex-col gap-2">
          {replies.map(
            (rep) =>
              rep?._id && ( // ✅ تأكد إن الرد له _id
                <CommentCard
                  key={rep._id}
                  comment={rep}
                  postId={postId}
                  callback={callback}
                />
              ),
          )}
        </div>
      )}
    </div>
  );
}
// import React, { useContext, useState, useEffect } from "react";
// import UserImg from "../../assets/userImage.png";
// import CommentDropDown from "../PostDropDown/CommentDropDown";
// import { AuthContext } from "../../context/authContext";
// import {
//   createReply,
//   likeUnlikeComment,
//   getReplies,
// } from "../../Services/commentAp";

// export default function CommentCard({ comment, callback, postId }) {
//   const { userData } = useContext(AuthContext);

//   const [showReplies, setShowReplies] = useState(false);
//   const [showReplyInput, setShowReplyInput] = useState(false);
//   const [replyText, setReplyText] = useState("");
//   const [replies, setReplies] = useState([]);
//   const [repliesCount, setRepliesCount] = useState(comment.repliesCount || 0);
//   const [likesCount, setLikesCount] = useState(comment.likesCount || 0);
//   const [liked, setLiked] = useState(comment.liked || false);

//   // جلب الردود من السيرفر
//   const loadReplies = async () => {
//     try {
//       const data = await getReplies(
//         postId,
//         comment._id,
//         1,
//         10,
//         userData?.token,
//       );
//       if (Array.isArray(data)) setReplies(data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const handleReply = async () => {
//     if (!replyText.trim()) return;
//     if (!userData?.token) return alert("Login first");

//     try {
//       await createReply(postId, comment._id, replyText, userData.token);

//       // إضافة الرد محليًا بدون انتظار إعادة تحميل
//       const newReply = {
//         _id: new Date().getTime(), // ID مؤقت
//         content: replyText,
//         commentCreator: userData,
//         createdAt: new Date().toISOString(),
//         likesCount: 0,
//         repliesCount: 0,
//       };
//       setReplies((prev) => [...(prev || []), newReply]);
//       setRepliesCount((prev) => (prev || 0) + 1);
//       setReplyText("");
//       setShowReplies(true);
//       setShowReplyInput(false);

//       if (callback) callback(); // لتحديث التعليقات في الصفحة الرئيسية
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const handleLike = async () => {
//     if (!userData?.token) return alert("Login first");

//     try {
//       await likeUnlikeComment(postId, comment._id, userData.token);
//       setLiked((prev) => !prev);
//       setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
//       if (callback) callback();
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const toggleReplies = async () => {
//     if (!showReplies) await loadReplies();
//     setShowReplies((prev) => !prev);
//   };

//   if (!comment) return null;

//   return (
//     <div className="w-full flex flex-col border border-gray-300 rounded-2xl p-3 my-2">
//       {/* التعليق الرئيسي */}
//       <div className="flex items-start justify-between">
//         <div className="flex">
//           <img
//             src={comment.commentCreator.photo || UserImg}
//             className="w-10 h-10 rounded-full"
//             alt={comment.commentCreator.name || "User"}
//           />
//           <div className="ml-3">
//             <h3 className="font-semibold">{comment.commentCreator.name}</h3>
//             <p className="text-xs text-gray-500">
//               {comment.createdAt?.split(".")[0].replace("T", " ")}
//             </p>
//             <p className="mt-1">{comment.content}</p>
//           </div>
//         </div>
//         {userData?._id === comment.commentCreator._id && (
//           <CommentDropDown
//             callback={callback}
//             postId={postId}
//             commentId={comment._id}
//           />
//         )}
//       </div>

//       {/* أزرار الإعجاب والرد */}
//       <div className="flex gap-4 mt-2 text-sm text-gray-500 font-semibold">
//         <button onClick={handleLike} className="hover:text-blue-600">
//           {liked ? "❤️" : "Like"} ({likesCount})
//         </button>

//         <button
//           onClick={() => setShowReplyInput((prev) => !prev)}
//           className="hover:text-blue-600"
//         >
//           Reply ({repliesCount})
//         </button>

//         {repliesCount > 0 && (
//           <button onClick={toggleReplies} className="hover:text-blue-600">
//             {showReplies ? "Hide Replies" : "Show Replies"}
//           </button>
//         )}
//       </div>

//       {/* input للرد */}
//       {showReplyInput && (
//         <div className="mt-2 flex gap-2">
//           <input
//             value={replyText}
//             onChange={(e) => setReplyText(e.target.value)}
//             placeholder="Write a reply..."
//             className="border rounded px-2 py-1 flex-1"
//           />
//           <button
//             onClick={handleReply}
//             className="bg-blue-500 text-white px-3 rounded"
//           >
//             Send
//           </button>
//         </div>
//       )}

//       {/* الردود */}
//       {showReplies && replies.length > 0 && (
//         <div className="mt-2 ml-12 flex flex-col gap-2">
//           {replies.map((rep) => (
//             <CommentCard
//               key={rep._id}
//               comment={rep}
//               postId={postId}
//               callback={callback}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
// import React, { useContext } from "react";
// import UserImg from "../../assets/userImage.png";
// import CommentDropDown from "../PostDropDown/CommentDropDown";
// import { AuthContext } from "../../context/authContext";
// export default function CommentCard({ comment, callback, postId }) {
//   const { userData } = useContext(AuthContext);

//   if (!comment) return null;

//   return (
//     <div className="w-full h-20 flex items-center my-2 justify-between border border-gray-300 rounded-md p-3">
//       <div className="flex mt-2 py-4">
//         <img
//           src={comment.commentCreator.photo || UserImg}
//           className="w-10 h-10 rounded-full"
//           alt={comment.commentCreator.name || "User"}
//         />
//         <div className="ml-3">
//           <h3 className="font-semibold">{comment.commentCreator.name}</h3>
//           <p className="text-xs text-gray-500">
//             {comment.createdAt?.split(".")[0].replace("T", " ")}
//           </p>
//           <p>{comment.content}</p>
//         </div>
//       </div>

//       {userData?._id === comment.commentCreator._id && (
//         <CommentDropDown
//           callback={callback}
//           postId={postId}
//           commentId={comment._id}
//         />
//       )}
//     </div>
//   );
// }
