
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

const ContactCard = ({ contact, clickHandler }) => {
  const { id, name, email } = contact;

  return (
    <div
      className="item"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px",
        borderBottom: "1px solid #ddd",
      }}
    >
      {/* Left: Avatar + Info */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          className="ui avatar image"
          src={user}
          alt="user"
          style={{ marginRight: "15px" }}
        />
        <div className="content">
          <Link to={`/contact/${id}`} state={{ contact }}>
            <div className="header">{name}</div>
            <div>{email}</div>
          </Link>
        </div>
      </div>

      {/* Right: Icons */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <i
          className="trash alternate outline icon"
          style={{
            color: "red",
            fontSize: "18px",
            cursor: "pointer",
            marginRight: "15px",
          }}
          onClick={() => clickHandler(id)}
        ></i>

        <Link to={`/edit/${id}`} state={{ contact }}>
  <i
    className="edit alternate outline icon"
    style={{ color: "blue", fontSize: "18px", cursor: "pointer" }}
  />
</Link>
      </div>
    </div>
  );
};

export default ContactCard;
