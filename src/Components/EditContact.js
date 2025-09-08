import React from 'react';
import { Link } from 'react-router-dom';
import { withNavigation } from "./withNavigation"; // adjust path as needed
import { withLocation } from "./withLocation";

class EditContact extends React.Component {
  constructor(props) {
    super(props);
    const { id, name, email } = props.location.state.contact;
    this.state = { id, name, email };
  }

  update = (e) => {
    e.preventDefault();

    const { name, email } = this.state;
    if (name === "" || email === "") {
      alert("All fields are mandatory.");
      return;
    }

    this.props.UpdateContactHandler(this.state);
    this.setState({ name: "", email: "" });
    this.props.navigate("/");
  };

  render() {
    return (
      <div className="max-w-4xl mx-auto p-5 pt-16">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Edit Contact</h2>
          <Link to="/">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mt-1">
              Back to Contact List
            </button>
          </Link>
        </div>

        {/* Form */}
        <form onSubmit={this.update} className="space-y-6 bg-white shadow-md rounded p-6">
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={this.state.name}
              onChange={(e) => this.setState({ name: e.target.value })}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="text"
              name="email"
              placeholder="Email"
              value={this.state.email}
              onChange={(e) => this.setState({ email: e.target.value })}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition duration-200"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    );
  }
}

export default withNavigation(withLocation(EditContact));
