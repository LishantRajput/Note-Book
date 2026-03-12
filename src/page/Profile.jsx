import { useState } from "react";
import "../App.css";
import { useAuthState } from "../contextapi/AuthState";
import { toast } from "react-toastify";
import download from "../assets/download.png"

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const { user, setUser, setLoader, profileinfo } = useAuthState()
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };


  return (
    <div className="profile-container">

      {/* Avatar */}
      <div className="avatar-section">
        <img src={download} alt="avatar" className="avatar" />
      </div>

      {/* Personal Details Card */}
      <div className="card">
        <h2>Personal Details</h2>

        <div className="grid">
          {[
            "name",
            "email",
            "phone",
            "age",
            "gender",
            "city",
            "state",
            "country",
            "pincode",
          ].map((field) => (
            <div key={field} className="form-group">
              <label>{field}</label>

              {isEditing ? (
                <input
                  type="text"
                  name={field}
                  value={user[field]}
                  onChange={handleChange}
                />
              ) : (
                <span>{user[field]}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Account Type Card */}
      <div className="card">
        <h2>Account Type</h2>


        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="accountType"
              value="private"
              checked={user.isPrivate === "private"}
              onChange={handleChange}
            />
            Private
          </label>

          <label>
            <input
              type="radio"
              name="accountType"
              value="public"
              checked={user.isPrivate === "public"}
              onChange={handleChange}
            />
            Public
          </label>
        </div>
         
      </div>

      {/* Button */}
      {!isEditing ? (
        <button className="btn" onClick={() => setIsEditing(true)}>
          Edit Profile
        </button>
      ) : (
        <button className="btn save" onClick={handleSave}>
          Save Changes
        </button>
      )}
    </div>
  );
}

export default Profile;
