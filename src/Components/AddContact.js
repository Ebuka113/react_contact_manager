import React from 'react';
import { Link } from 'react-router-dom';
import { withNavigation } from './withNavigation'; // adjust path as needed

class AddContact extends React.Component {  //how to create class component //and we want to add the user name from the input using 'state'
  state = {
    name: "",
    email: ""
 };

  add = (e) => {
    e.preventDefault();
    if(this.state.name === "" || this.state.email === ""){
      alert("All the fields are mandatory");
      return;
    }
    
     // Call parent handler
    this.props.addContactHandler(this.state);//to call the addhandler on child but first you must assign to parent app.js
    
     // Clear the input fields
    this.setState({ name: "", email: ""});//to clear the input after submit// now only app.js the users name is uploaded (check console) after submit while theinput is cleared
    
    // Navigate to contact list page
    this.props.navigate("/");
  };
    render() {
        return(
            <div className="ui main" style={{ padding: '20px', paddingTop: '35px', maxWidth: '1440px'}}>

            <div className="spaceAdd" style={{display: 'flex', justifyContent: "space-between"}}>
             <h2> Add Contact</h2>
             <Link to={"/"}>
             <button className="ui button blue right" style={{marginTop: '35px'}}> Link Back Contact</button>
             </Link>
           </div>

              <form className="ui form" onSubmit={this.add}>
                <div className="field">
                    <label  htmlFor="name">Name</label>
                  <input type="text" name="name" placeholder="Name" value={this.state.name}  onChange={(e) => this.setState({name: e.target.value})}/>
                     <label htmlFor="email">Email</label>
                  <input type="text" name="email"  placeholder="Email" value={this.state.email} onChange={(e) => this.setState({email: e.target.value})}/>
                </div>
              
                <button className='ui button blue'>Add</button>
          
               
              </form>
            </div>
        );
    }

}

export default withNavigation(AddContact);
