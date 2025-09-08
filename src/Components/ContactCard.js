
//using destructing so we dont repeat this process anytime will need it by creating new component
//contactcard, placing it here and using prop to destruture for simpler reuse

//before we use this code below on contactlist component. note the difference when we seperate it and create a component for it
/*<div className="item" style={{ display: 'flex', gap:'1050px', alignItems: 'center' }}>
                <div className="content">
                    <div className="header">{contact.name}</div>
                    <div>{contact.email}</div>
                </div>
                <i class="trash alternate outline icon" style={{ color: 'red', cursor: 'pointer', marginTop: '7px'}}></i>

            </div>); */
            // <Link to={`{/contact/${id}}`}> using it to create different rout for wrapped individual name and
            //email so when clicked on them it take to another using the value id

            /*new way to make the contact id(the user email and name) when click go to ui ContactDetail component 
            ✅ Use useLocation() instead of props.location.

            ✅ Pass state={{ contact }} through the <Link />.

             ✅ Wrap element={<Component />} in your Routes.*/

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

