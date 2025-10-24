import React from 'react'
import { Link } from "react-router-dom";
import { BookOpenText, Info, Edit, UserCircle, Trash } from "lucide-react";
import SingleBookCard from './SingleBookCard';

const BooksCard = ({ books }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {books.map((item) => (
            <SingleBookCard key={item._id} item={item} />
        ))}
    </div>
  )
}

export default BooksCard