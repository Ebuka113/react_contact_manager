import user from "../images/picture (2).png";
import { Link, useLocation } from "react-router-dom";


const ContactDetail = () => {
  const location = useLocation();
  const { name, email } = location.state.contact;
  console.log(location);

    return(
        <div className="main" style={{padding: '65px 0 0 20px'}}>
            <div className="ui card centered">
                <div className="image">
                    <img src={user} alt="user"/>
                </div>
                <div className="content">
                    <div className="header">{name}</div>
                    <div className="description">{email}</div>
                </div>
            </div>
            <div className="center-div">
                <Link to={'/'}>
                <button className="ui button blue center">back to contact list</button>
                </Link>
            </div>
        </div>

    );
  

};

export default ContactDetail;