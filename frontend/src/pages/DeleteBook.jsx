import React, { useState } from "react";
import axios from "axios";
import Spinner from "../component/Spinner";
import BackButton from "../component/BackButton";
import { useNavigate, useParams } from "react-router-dom";

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const handleDeleteBook = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5000/books/${id}`)
      .then(() => {
        setLoading(false);
        navigate("/");
      })
      .catch((error) => {
        setLoading(false);
        alert("Book Deletion failed..");
        console.log(error);
      });
  };

  return (
    <div className="p-4">
      <BackButton />
      <h1 className="text-3xl my-4">Delete Book</h1>
      {loading ? <Spinner /> : ""}
      <div className="flex flex-col items-center border-2 border-sky-400 rounded-xl w-[600px] p-8 mx-auto">
        <h3 className="text-2xl">Are you sure you want to delete this book?</h3>
        <div className="flex w-full justify-around">
          <button
            className="px-6 py-4 text-sm rounded-md bg-red-600 text-white m-8 cursor-pointer w-full"
            onClick={handleDeleteBook}
          >
            Yes, Delete
          </button>

          <button
            className='px-6 py-4 text-sm rounded-md bg-green-600 text-white m-8 cursor-pointer w-full'
            onClick={navigate.bind(this, "/")}
          >
            No, Don't
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteBook;
