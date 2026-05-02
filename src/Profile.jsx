import { useContext, useState } from "react";
import { MyContext } from "./MyContext";
import "./Profile.css";
import server from "./environment.js";

export default function Profile({ close }) {
  const { user, setUser } = useContext(MyContext);

  const [form, setForm] = useState({
    displayName: user?.displayName || "",
    username: user?.username || "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    const res = await fetch(`${server}/api/user/update`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(form),
    });

    const data = await res.json();
    // console.log(data);

    if (res.ok) {
      setUser(data.user); //  update UI instantly
      close();
    } else {
      alert("Update failed");
    }
  };

  return (
    <div className="profileModal">
        <div className="profileBox">
            <h2>Edit profile</h2>

            {/* Avatar */}
            <div className="avatarWrapper">
                <div className="avatar">
                    {form.displayName?.slice(0, 2).toUpperCase()}
                </div>

                <div className="cameraIcon">
                    <i className="fa-solid fa-camera"></i>
                </div>
            </div>

            {/* Display name */}
            <label>Display name</label>
            <input
            name="displayName"
            value={form.displayName}
            onChange={handleChange}
            />

            {/* Username */}
            <label>Username</label>
            <input name="username" value={form.username} onChange={handleChange} />

            <p className="infoText">Your profile helps people recognize you.</p>

            {/* Buttons */}
            <div className="actions">
                <button className="cancelBtn" onClick={close}>
                    Cancel
                </button>
                <button className="saveBtn" onClick={handleSave}>
                    Save
                </button>
            </div>
        </div>
    </div>
  );
}
