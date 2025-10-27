import React from "react";
import { FaShareAlt, FaEye, FaStar, FaRegBookmark } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const { title, rating, total_view, author, thumbnail_url, details, tags } =
    news;

  return (
    <div className="card bg-base-100 shadow-md rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Author Section */}
      <div className="flex bg-base-200 items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toLocaleDateString("en-GB")}
            </p>
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-3 text-gray-500">
          <FaRegBookmark className="cursor-pointer hover:text-gray-700" />
          <FaShareAlt className="cursor-pointer hover:text-gray-700" />
        </div>
      </div>

      {/* Title */}
      <h3 className="px-4 text-lg font-semibold">{title}</h3>

      {/* Image */}
      <figure className="px-4 mt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full object-cover h-56"
        />
      </figure>

      {/* Details */}
      <div className="px-4 py-3">
        <p className="text-sm text-gray-600 leading-relaxed">
          {details.slice(0, 160)}...
          <span className="text-orange-500 font-medium cursor-pointer">
            Read More
          </span>
        </p>

        {/* Tags */}
        <div className="mt-2 text-xs text-gray-400">
          <span className="font-semibold text-gray-600">Tags:</span>{" "}
          {tags.map((tag, index) => (
            <span key={index}>
              {tag}
              {index < tags.length - 1 && ", "}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t px-4 py-3 text-sm text-gray-600">
        <div className="flex items-center gap-1 text-orange-400">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={
                i < rating.number ? "text-orange-400" : "text-gray-300"
              }
            />
          ))}
          <span className="text-gray-700 font-medium">{rating.number}</span>
        </div>

        <div className="flex items-center gap-2">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
