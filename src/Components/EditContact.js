import React from 'react';
import { Link } from 'react-router-dom';
import { withNavigation } from "./withNavigation";// adjust path as needed
import { withLocation } from "./withLocation"; 

/*here is a same copy of AddContact but we use to use it to edit api data */

class EditContact extends React.Component {  //how to create class component //and we want to add the user name from the input using 'state'
constructor(props) {
    super(props);
    const { id, name, email } = props.location.state.contact;
    this.state = { id, name, email };
  }

  update = (e) => {
    e.preventDefault();

    const { name, email } = this.state;
    if(name === "" || email === ""){
      alert("All the fields are mandatory");
      return;
    }
    
    
       // Call update handler passed from App.js
    this.props.UpdateContactHandler(this.state);


     // Clear the input fields
    this.setState({ name: "", email: ""});//to clear the input after submit// now only app.js the users name is uploaded (check console) after submit while theinput is cleared
    
    // Navigate to contact list page
    this.props.navigate("/");
  };
    render() {
        return(
            <div className="ui main" style={{ padding: '20px', paddingTop: '35px', maxWidth: '1440px'}}>

            <div className="spaceAdd" style={{display: 'flex', justifyContent: "space-between"}}>
             <h2> Edit Contact</h2>
             <Link to={"/"}>
             <button className="ui button blue right" style={{marginTop: '35px'}}> Link Back Contact</button>
             </Link>
           </div>

              <form className="ui form" onSubmit={this.update}>
                <div className="field">
                    <label  htmlFor="name">Name</label>
                  <input type="text" name="name" placeholder="Name" value={this.state.name}  onChange={(e) => this.setState({name: e.target.value})}/>
                     <label htmlFor="email">Email</label>
                  <input type="text" name="email"  placeholder="Email" value={this.state.email} onChange={(e) => this.setState({email: e.target.value})}/>
                </div>
              
                <button className='ui button blue'>Update</button>
          
               
              </form>
            </div>
        );
    }

}

export default withNavigation(withLocation(EditContact));
