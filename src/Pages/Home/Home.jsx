import React, { useEffect, useState } from "react";
import PostCard from "../../Card/PostCard";
import { GetAllPosts } from "../../Services/PostApi";
import LoadingPage from "../../Components/LoadingPage/LoadingPage";
import CreatePost from "../../Components/CreatePost/CreatePost";

export default function Home() {
  const [allPosts, setAllPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  async function getPosts() {
    setIsLoading(true);
    setApiError(null);

    try {
      const response = await GetAllPosts();
      if (response.success && Array.isArray(response.data.posts)) {
        setAllPosts(response.data.posts);
        if (response.data.posts.length === 0) setApiError("No posts found.");
      } else {
        setAllPosts([]);
        setApiError("No posts found or API error.");
      }
    } catch (error) {
      console.error(error);
      setAllPosts([]);
      setApiError("Failed to fetch posts from server.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div className="bg-gray-300 min-h-screen p-5">
      <CreatePost callback={getPosts} />
      {isLoading ? (
        <LoadingPage />
      ) : apiError ? (
        <p className="text-red-500 text-center text-xl">{apiError}</p>
      ) : (
        allPosts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            callback={getPosts}
            allComments={false}
          />
        ))
      )}
    </div>
  );
}
