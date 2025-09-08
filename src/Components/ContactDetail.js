import user from "../images/picture (2).png";
import { Link, useLocation } from "react-router-dom";

const ContactDetail = () => {
  const location = useLocation();
  const { name, email } = location.state.contact;

  return (
    <div className="pt-16 px-5">
      {/* Card Container */}
      <div className="max-w-sm mx-auto bg-white shadow-md rounded-lg overflow-hidden text-center p-6">
        <div className="flex justify-center mb-4">
          <img
            src={user}
            alt="user"
            className="w-24 h-24 rounded-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">{name}</h2>
          <p className="text-gray-600">{email}</p>
        </div>
      </div>

      {/* Back Button */}
      <div className="flex justify-center mt-6">
        <Link to="/">
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition duration-200">
            Back to Contact List
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ContactDetail;
