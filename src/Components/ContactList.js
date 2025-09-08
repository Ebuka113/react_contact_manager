import ContactCard from "./ContactCard";
import { Link } from "react-router-dom";


//because the object has two property in app.js so the contact.name, and contact.email repeats and we want to reuse so we created a ContactCard and return it to the contactList component adding the iterate map contact to it so when calling it on contactcard it will relate to the map

const ContactList = (props) => {
  const deleteContactHandler = (id) => {
    props.getContactId(id);
  };

  const renderContactList = props.contacts.map((contact) => (
    <ContactCard contact={contact} clickHandler={deleteContactHandler} key={contact.id} />
  ));

  const getSearchTerm = (e) => {
    props.searchKeyword(e.target.value);
  };

  return (
    <div className="p-5 pt-9">
      {/* Header with title and Add button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Contact List</h2>
        <Link to="/add">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mt-9">
            Link Back Add
          </button>
        </Link>
      </div>

      {/* Search input */}
      <div className="mb-6">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Search contacts"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={props.term}
            onChange={getSearchTerm}
          />
          <svg
            className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
          </svg>
        </div>
      </div>

      {/* Contact list or no contacts message */}
      <div>
        {renderContactList.length > 0 ? (
          <div className="divide-y divide-gray-200">{renderContactList}</div>
        ) : (
          <p className="text-gray-500 text-center">No contact available</p>
        )}
      </div>
    </div>
  );
};

export default ContactList;
