import React from "react";

export default function Footer() {
  return (
    <>
      <footer className=" bg-white  dark:bg-gray-800">
        {/* <hr className="border-green-800 sm:mx-auto dark:border-gray-700 px-2 py-2" /> */}
        <div className="sm:flex sm:items-center sm:justify-around my-10 mx-5">
          <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
            © 2022{" "}
            <a
              href="https://flowbite.com"
              target="_blank"
              className="hover:underline"
            >
              Flowbite™
            </a>
            . All Rights Reserved.
          </span>
        </div>
      </footer>
    </>
  );
}
