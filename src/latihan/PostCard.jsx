
import { useState } from "react";

function PostCard({ title, body }) {
  const [clicked, setClicked] = useState(false);

  return (
    <article
      onClick={() => setClicked(true)}
      className={`${
        clicked ? "bg-blue-100" : "bg-white"
      } cursor-pointer rounded-lg p-6 shadow-md transition-colors duration-200`}
    >
      <h2 className="mb-3 text-lg font-semibold text-gray-900">
        {title}
      </h2>

      <p className="text-sm leading-6 text-gray-600">
        {body}
      </p>
    </article>
  );
}

export default PostCard;
