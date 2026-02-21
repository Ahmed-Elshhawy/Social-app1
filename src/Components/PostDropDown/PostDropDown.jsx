import React, { useState } from "react";
import { createMyPost, deletePost, updateMyPost } from "../../Services/PostApi";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";

export default function PostDropDown({ postId, commentId, callback }) {
  const handleDelete = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Login first");

    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const data = await deletePost(postId, token);
      if (data?.success) {
        alert("Post deleted successfully!");
        if (callback) callback();
      } else {
        alert("Failed to delete post: " + (data?.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error deleting post!");
    }
  };
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [postBody, setpostBody] = useState("");
  const [image, setimage] = useState("");
  const [loading, setloading] = useState(false);
  const [imageUrl, setimageUrl] = useState("");
  async function updatePost(e) {
    setloading(true);
    e.preventDefault();
    console.log("add", postBody, image);
    const formData = new FormData();
    formData.append("body", postBody ?? "");
    if (image) {
      formData.append("image", image);
    }
    const response = await updateMyPost(formData, postId);
    console.log(response);
    if (response.message == "post updated successfully") {
      await callback();
      setpostBody("");
      setimageUrl("");
    }
    setloading(false);
  }
  function handleImg(e) {
    // console.log(e.target.files[0]);
    // console.log(URL.createObjectURL(e.target.files[0]));
    setimage(e.target.files[0]);
    setimageUrl(URL.createObjectURL(e.target.files[0]));
    //   empty value
    e.target.value = "";
  }
  return (
    <>
      <Dropdown>
        <DropdownTrigger className="">
          <Button className="bg-white pb-5 text-3xl  ">...</Button>
        </DropdownTrigger>
        <DropdownMenu
          className=" border-0 bg-white p-0 text-center"
          aria-label="Static Actions"
        >
          <DropdownItem className="bg-white p-0 " key="edit">
            <Button className="bg-white border-0 w-full " onPress={onOpen}>
              Edit Post
            </Button>
          </DropdownItem>
          <DropdownItem
            key="delete"
            className="text-danger text-center"
            color="danger"
            onPress={handleDelete}
          >
            Delete Post
          </DropdownItem>
          {/* <DropdownItem
            key="delete"
            className="text-danger text-center"
            color="danger"
          >
            <Button className="bg-white" onPress={handleDelete}>
              Delete Post
            </Button>
          </DropdownItem> */}
        </DropdownMenu>
      </Dropdown>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Update Post
              </ModalHeader>
              <ModalBody>
                <form onSubmit={updatePost}>
                  <div className="editor mx-auto  py-5 mt-5 bg-gray-50 flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-4xl">
                    <h2 className="text-xl text-center font-bold my-4">Post</h2>
                    <input
                      value={postBody}
                      onChange={(e) => {
                        setpostBody(e.target.value);
                      }}
                      className="title bg-gray-100 border border-gray-300 p-2 mb-4 outline-none"
                      spellCheck="false"
                      placeholder="Add Post"
                      type="text"
                    />
                    {imageUrl && (
                      <div className="relative">
                        <img
                          className="w-full"
                          src={imageUrl}
                          alt="post image"
                        />
                        <svg
                          onClick={() => {
                            setimageUrl("");
                          }}
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="size-6 absolute top-4 end-4"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18 18 6M6 6l12 12"
                          />
                        </svg>
                      </div>
                    )}
                    <input
                      onChange={handleImg}
                      id={postId}
                      type="file"
                      className="hidden"
                    />

                    {/* icons */}
                    <div className="icons flex text-gray-500 m-2">
                      <svg
                        className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <svg
                        className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <label htmlFor={postId}>
                        <svg
                          className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                          />
                        </svg>
                      </label>
                      <div className="count ml-auto text-gray-400 text-xs font-semibold">
                        0/300
                      </div>
                    </div>

                    {/* buttons */}
                    <div className="buttons flex justify-end">
                      <Button
                        isLoading={loading}
                        type="submit"
                        className="btn border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500"
                      >
                        Post
                      </Button>
                    </div>
                  </div>
                </form>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
