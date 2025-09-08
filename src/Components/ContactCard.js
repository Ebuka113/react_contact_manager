

import user from "../images/picture (2).png";
import { Link } from "react-router-dom";
import { FaTrashAlt, FaEdit } from "react-icons/fa"; // ✅ import icons

const ContactCard = ({ contact, clickHandler }) => {
  const { id, name, email } = contact;

  return (
    <div className="flex items-center justify-between p-3 border-b border-gray-300">
      {/* Left: Avatar + Info */}
      <div className="flex items-center">
        <img
          src={user}
          alt="user"
          className="w-10 h-10 rounded-full mr-4"
        />
        <div>
          <Link to={`/contact/${id}`} state={{ contact }}>
            <div className="font-semibold text-lg hover:underline">{name}</div>
            <div className="text-gray-600">{email}</div>
          </Link>
        </div>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => clickHandler(id)}
          aria-label="Delete Contact"
          className="text-red-600 hover:text-red-800 text-xl"
        >
          <FaTrashAlt />
        </button>

        <Link to={`/edit/${id}`} state={{ contact }}>
          <FaEdit className="text-blue-600 hover:text-blue-800 text-xl" />
        </Link>
      </div>
    </div>
  );
};

export default ContactCard;

