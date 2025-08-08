import React, { Component } from 'react';
import { FaSmile } from 'react-icons/fa';

class HelloUser extends Component {
  render() {
    return (
      <div className="hello-user">
        <h2>
          Bienvenue sur SimpleBlog <FaSmile style={{ color: '#3d5a40', marginLeft: '8px' }} />
        </h2>
        <p>Découvrez et partagez vos articles préférés.</p>
      </div>
    );
  }
}

export default HelloUser;
