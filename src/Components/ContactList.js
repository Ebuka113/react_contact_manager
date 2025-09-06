import ContactCard from "./ContactCard";
import { Link } from "react-router-dom";


//because the object has two property in app.js so the contact.name, and contact.email repeats and we want to reuse so we created a ContactCard and return it to the contactList component adding the iterate map contact to it so when calling it on contactcard it will relate to the map
const ContactList = (props) => {
  console.log(props);


  const deleteContactHandler = (id) => {
    props.getContactId(id);
  };

    const renderContactList = props.contacts.map((contact) => {
        return (
            <ContactCard contact={contact} clickHandler={deleteContactHandler} key={contact.id}/>
        );
    });

 const getSearchTerm = (e) => {
  props.searchKeyword(e.target.value);
   };


    return (
        <div className="main" style={{ padding: '20px', paddingTop: '35px',}}>
           <div className="space" style={{display: 'flex', justifyContent: "space-between"}}>
             <h2>Contact List</h2>
             <Link to={"/add"}>
             <button className="ui button blue right" style={{marginTop: '35px'}}> Link Back Add</button>
             </Link>
           </div>

           <div className="ui search">
            <div className="ui icon input">
              <input
              type="text" 
              placeholder="search contacts" 
              className="prompt" 
              value={ props.term} 
              onChange={ getSearchTerm}/>
              <i className="search icon"></i>
            </div>
           </div>
        
        <div className="ui celled list">{renderContactList.length > 0 ? renderContactList : "No contact available"} </div>
        </div>
    );

}
export default ContactList;