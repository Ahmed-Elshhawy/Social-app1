import React, { useEffect, useState } from "react";
import { GetSinglePost } from "../../Services/PostApi";
import { useParams } from "react-router-dom";
import PostCard from "../../Card/PostCard";
import LoadingPage from "../../Components/LoadingPage/LoadingPage";

export default function Singlepost() {
  let { postId } = useParams();
  const [postDetails, setpostDetails] = useState(null);

  async function GetPostDetails() {
    const response = await GetSinglePost(postId);
    console.log(response.data);

    if (response.message === "success") {
      setpostDetails(response.data.post);
    }
  }

  useEffect(() => {
    GetPostDetails();
  }, [postId]);

  return (
    <>
      {postDetails ? (
        <PostCard
          callback={GetPostDetails}
          allComments={true}
          post={postDetails}
        />
      ) : (
        <LoadingPage />
      )}
    </>
  );
}
