import React from 'react';
import { Link } from 'react-router-dom';
import { withNavigation } from './withNavigation'; // adjust path as needed

class AddContact extends React.Component {
  state = {
    name: "",
    email: ""
  };

  add = (e) => {
    e.preventDefault();
    if (this.state.name === "" || this.state.email === "") {
      alert("All the fields are mandatory");
      return;
    }

    // Call parent handler
    this.props.addContactHandler(this.state);

    // Clear inputs
    this.setState({ name: "", email: "" });

    // Navigate to contact list page
    this.props.navigate("/");
  };

  render() {
    return (
      <div className="max-w-[1440px] mx-auto px-5 pt-10">
        <div className="flex justify-between items-center mb-6 pt-16">
          <h2 className="text-2xl font-semibold">Add Contact</h2>
          <Link to="/">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Back to Contacts
            </button>
          </Link>
        </div>

        <form onSubmit={this.add} className="space-y-6 max-w-md">
          <div>
            <label htmlFor="name" className="block mb-1 font-medium text-gray-700">
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Name"
              value={this.state.name}
              onChange={(e) => this.setState({ name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-1 font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Email"
              value={this.state.email}
              onChange={(e) => this.setState({ email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Add
          </button>
        </form>
      </div>
    );
  }
}

export default withNavigation(AddContact);
