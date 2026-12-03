// Task Overview:
// Create a User Card component that:
//     Accepts a user details object (name, email, age, location, picture) as prop.
//     Displays user details in a card format.
//     Conditionally renders "Adult" or "Minor" based on age.
//     Adds a button to toggle email visibility.c
import {useState} from 'react';
const UserCard = ({user}) => {
    console.log(user);
    
  const [showEmail, setShowEmail] = useState(false);
  const toggleEmail = () => {
    setShowEmail(!showEmail)
  };
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "8px",
        textAlign: "center",
      }}
    >
      <img style={{ borderRadius: "50%" }} />
      <h2></h2>
      <p>
        Age: {user.dob.age} ({user.dob.age >= 18 ? "Adult" : "Minor"})
      </p>
      <p>Location:{user.location.city}</p>

      <p>Email:{showEmail?user.email:"*****@*****.com"}</p>

      <button onClick={toggleEmail}>{showEmail?"Hide Email":"Show Email"}</button>
    </div>
  );
};

export default UserCard;