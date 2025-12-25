import React from 'react';
import './PersonProfile.css';

class PersonProfile extends React.Component {
  render() {
    const { person } = this.props;
    return (
      <div className="person-profile">
        <img 
          src={person.imgSrc} 
          alt={person.fullName}
          className="profile-image"
        />
        <h2 className="profile-name">{person.fullName}</h2>
        <p className="profile-profession">{person.profession}</p>
        <p className="profile-bio">{person.bio}</p>
      </div>
    );
  }
}

export default PersonProfile;