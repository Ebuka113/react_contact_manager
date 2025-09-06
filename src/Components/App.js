import React, { useState, useEffect } from 'react'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import api from '../api/contactsapi.js';
import './App.css';
import Header from './Header.js';
import AddContact from './AddContact.js';
import EditContact from './EditContact.js';
import ContactList from './ContactList.js';
import ContactDetail from './ContactDetail.js'

function App() {
  const LOCAL_STORAGE_KEY = "contacts";

  // Lazy initialize contacts from localStorage
 const [contacts, setContacts] = useState([]);

 const [searchTerm, setSearchTerm] = useState("");

 const [searchResults, setSearchResults] = useState([]);

  //retrievveContactsapi-- to fetch
  const retrieveContacts = async () => {
  const response = await api.get("/contacts");
  console.log("Fetched contacts:", response.data);
  return response.data;
};

  const addContactHandler = async (contact) => {
    console.log("New contact added:", contact);
    const request = {  //how to post/request api new contact on the AddContact add button. so it adds on the api
      id: uuidv4(),
      ...contact
    };

    
    const response = await api.post("/contacts", request)
    console.log(response);
    setContacts([...contacts, response.data]);
  };


  const updateContactHandler = async (updatedContact) => {
  const response = await api.put(`/contacts/${updatedContact.id}`, updatedContact);
  setContacts(
    contacts.map((contact) =>
      contact.id === updatedContact.id ? response.data : contact
    )
  );
};

  const removeContactHandler = async(id) => {
    await api.delete(`/contacts/${id}`);  //to delete an api data
    const newContactList = contacts.filter(contact => contact.id !== id);
    setContacts(newContactList);
  };


  const searchHandler = (searchTerm) => { 
    setSearchTerm(searchTerm);
    if (searchTerm !== "")  {
      const newContactList = contacts.filter((contact) => {
        return  `${contact.name} ${contact.email}`.toLowerCase().includes(searchTerm.toLowerCase());//Object.values(contact).join(" ").toLowerCase().includes(searchTerm.toLowerCase());
      });
      setSearchResults(newContactList);
    }
     else{
      setSearchResults(contacts);
     }

  };

  
 
useEffect(() => {
  const getAllContacts = async () => {
    const allContacts = await retrieveContacts();
    if (allContacts)
       console.log("Setting contacts:", allContacts);  // 👈 Confirm setting state
       setContacts(allContacts);
  };
  getAllContacts();
}, []);
  

  useEffect(() => {
    console.log("Saving to localStorage:", contacts);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  return (
    <div className='ui container'>
      <Router>
      <Header/>
       <Routes>
     <Route path='/' element={<ContactList 
     contacts={ searchTerm.length < 1 ? contacts : searchResults} 
     getContactId={removeContactHandler} 
     term={searchTerm} 
     searchKeyword={ searchHandler} />} />

     <Route path='/add' element={<AddContact addContactHandler={addContactHandler} />} />
     <Route path='/edit/:id' element={<EditContact UpdateContactHandler={updateContactHandler} />} />
     <Route path="/contact/:id" element={<ContactDetail />} />
      {/*<AddContact addContactHandler={addContactHandler}/>*/}
      {/*<ContactList contacts={contacts} getContactId={removeContactHandler}/>*/}
      </Routes>
      </Router>
    </div>
  );
}

export default App;
