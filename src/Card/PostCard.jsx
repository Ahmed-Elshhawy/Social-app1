import React, { useContext, useEffect, useRef, useState } from "react";
import CommentCard from "../Components/CommentCard/CommentCard";
import { Link } from "react-router-dom";
import { Button, Input } from "@heroui/react";
import { CreateMyComment } from "../Services/commentApi";
import PostDropDown from "../Components/PostDropDown/PostDropDown";
import { AuthContext } from "../context/authContext";
import photoImg from "../assets/images/down.jpg";
import { getPostComments } from "../Services/getPostComments";
import { sharePost, toggleLike } from "../Services/PostApi";

export default function PostCard({ post, allComments, callback }) {
  const commentInputRef = useRef(null);
  const { userData } = useContext(AuthContext);

  const [isLiked, setIsLiked] = useState(post.isLikedByUser || false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    if (!userData?.token) return alert("Login first");

    setIsSharing(true);

    try {
      const message = "Sharing this great post @mentor_user";
      const data = await sharePost(post._id, userData.token, message);

      if (data?.success) {
        alert("Post shared successfully!");
        if (callback) callback();
      } else {
        alert("Failed to share post: " + data?.error || "Unknown error");
      }
    } catch (error) {
      console.error("Share error:", error);
      alert("Error sharing post!");
    } finally {
      setIsSharing(false);
    }
  };

  const handleLike = async () => {
    if (!userData?.token) return alert("Login first");
    setIsLiked((prev) => !prev);
    setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));

    try {
      const updated = await toggleLike(post._id, userData.token);
      if (updated?.likesCount !== undefined) {
        setLikesCount(updated.likesCount);
      }
    } catch (err) {
      console.error("Failed to like post:", err);

      setIsLiked((prev) => !prev);
      setLikesCount((prev) => (isLiked ? prev + 1 : prev - 1));
    }
  };

  // تحميل التعليقات
  const [comments, setComments] = useState([]);
  async function loadComments() {
    try {
      const data = await getPostComments(post._id);
      if (Array.isArray(data)) setComments(data);
    } catch (err) {
      console.error("Failed to load comments", err);
    }
  }

  useEffect(() => {
    loadComments();
  }, []);

  const [commentContent, setCommentContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const user = post.user || {};
  const userPhoto = photoImg;
  const userName = user.name || "Anonymous";
  const postBody = post.body || "";
  const postImage = post.image || "";
  const topComment = post.topComment || null;

  async function createComment(e) {
    e.preventDefault();
    if (!commentContent.trim()) return;

    setIsLoading(true);

    const realPostId = post._id || post.id;
    if (!realPostId) {
      console.error("Cannot create comment: postId is missing!");
      setIsLoading(false);
      return;
    }

    try {
      const response = await CreateMyComment(commentContent, realPostId);
      if (response.success) {
        if (callback) await callback();
        setCommentContent("");
      } else {
        console.error("Failed to create comment:", response.message);
        alert("Error: " + response.message);
      }
    } catch (error) {
      console.error("Error creating comment:", error);
      alert("Error creating comment!");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full flex flex-col px-3 lg:px-10">
      <div className="w-full sm:w-4/6 mx-auto">
        <div className="bg-white w-full rounded-md shadow-md py-3 px-3 my-5">
          {/* User Info */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <img
                className="rounded-full w-10 h-10 mr-3"
                src={user.photo}
                alt={userName}
              />
              <div>
                <h3 className="text-md font-semibold">{userName}</h3>
                <p className="text-xs text-gray-500">
                  {post.createdAt
                    ? post.createdAt.split(".")[0].replace("T", " ")
                    : ""}
                </p>
              </div>
            </div>
            {userData?._id === post?.user?._id && (
              <PostDropDown postId={post._id} callback={callback} />
            )}
          </div>

          {/* Post Content */}
          {postBody && <p>{postBody}</p>}
          {postImage && (
            <img
              className="w-full h-60 object-cover my-3"
              src={postImage}
              alt={postBody}
            />
          )}

          {/* Likes & Comments */}
          <div className="w-full h-8 flex items-center px-3 my-3">
            <div className="bg-blue-500 z-10 w-5 h-5 rounded-full flex items-center justify-center">
              <svg
                className="w-3 h-3 fill-current text-white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#b0b0b0"
                strokeWidth={2}
                strokeLinecap="square"
                strokeLinejoin="round"
              >
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
              </svg>
            </div>
            <div className="bg-red-500 w-5 h-5 rounded-full flex items-center justify-center -ml-1">
              <svg
                className="w-3 h-3 fill-current stroke-current text-white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#b0b0b0"
                strokeWidth={2}
                strokeLinecap="square"
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <div className="w-full flex justify-between">
              {/* <p className="ml-3 text-gray-500">8</p> */}
              <p className="ml-3 text-gray-500">{likesCount} Likes</p>
              <p className="ml-3 text-gray-500 ">
                <Link to={`/singlepost/${post._id}`}>
                  {/* {comments.length} Comment */}
                  {post.commentsCount} Comment
                </Link>
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-3 border-t-2 border-gray-400 py-4 w-full px-5 my-3">
            <button
              className="flex flex-row justify-center items-center w-full space-x-3"
              onClick={handleLike}
            >
              <span className="font-semibold text-lg text-gray-600 cursor-pointer">
                {isLiked ? "❤️" : "Like"}
              </span>
            </button>
            <button
              className="flex flex-row justify-center items-center w-full space-x-3 cursor-pointer"
              onClick={() => commentInputRef.current?.focus()}
            >
              <span className="font-semibold text-lg text-gray-600">
                Comment
              </span>
            </button>
            {/* <button className="flex flex-row justify-center items-center w-full space-x-3">
              <span className="font-semibold text-lg text-gray-600">Share</span>
            </button> */}
            <button
              className="flex flex-row justify-center items-center w-full space-x-3 cursor-pointer"
              onClick={handleShare}
              disabled={isSharing}
            >
              <span className="font-semibold text-lg text-gray-600">
                {isSharing ? "Sharing..." : "Share"}
              </span>
            </button>
          </div>

          {/* Add Comment */}
          <form onSubmit={createComment} className="flex gap-3 mb-3">
            <Input
              ref={commentInputRef}
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder="Add Your Comment..."
              variant="bordered"
            />
            <Button isLoading={isLoading} type="submit" color="primary">
              Add Comment
            </Button>
          </form>

          {/* Comments */}
          {allComments ? (
            comments.length > 0 ? (
              comments.map((singleComment) => (
                <CommentCard
                  key={singleComment._id}
                  comment={singleComment}
                  postId={post._id}
                  callback={callback}
                  // callback={loadComments}
                />
              ))
            ) : (
              <p className="text-gray-400 text-sm mt-2">No comments yet</p>
            )
          ) : topComment ? (
            <CommentCard
              comment={topComment}
              postId={post._id}
              callback={callback}
              // callback={loadComments}
            />
          ) : (
            <p className="text-gray-400 text-sm mt-2">No comments yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
