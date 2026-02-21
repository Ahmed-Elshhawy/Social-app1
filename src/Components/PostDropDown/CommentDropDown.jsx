import React, { useState } from "react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  Spinner,
} from "@heroui/react";
import { DeleteMyComment } from "../../Services/commentApi";

export default function CommentDropDown({ postId, commentId, callback }) {
  const [isLoading, setIsLoading] = useState(false);

  async function DeleteComment() {
    if (!postId || !commentId) return;

    setIsLoading(true);
    try {
      const response = await DeleteMyComment(postId, commentId);
      if (response.message === "comment deleted successfully") {
        await callback();
      } else {
        console.error("Failed to delete comment:", response);
      }
    } catch (error) {
      console.error("Error deleting comment:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button className="bg-white font-bold">...</Button>
      </DropdownTrigger>

      <DropdownMenu aria-label="Comment Actions">
        {/* Edit Comment */}
        <DropdownItem key="edit" textValue="Edit Comment">
          Edit Comment
        </DropdownItem>

        {/* Delete Comment */}
        <DropdownItem
          key="delete"
          textValue="Delete Comment"
          onClick={DeleteComment}
          className="text-danger"
          color="danger"
          disabled={isLoading}
        >
          <span className="flex items-center gap-2">
            {isLoading && <Spinner size="sm" />}
            Delete Comment
          </span>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
