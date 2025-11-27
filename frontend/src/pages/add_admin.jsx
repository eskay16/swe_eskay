import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export function AddAdmin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const location = useLocation()
  // console.log(location.state.message)

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:4000/admin/new-admin', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password }),
        credentials: "include"

      })

      const data = await res.json()
      // setResponse(data);

      if (data.success) {
        navigate('/delete_admin');
      }

    } catch (err) {
      console.log("Failed to Add new admin: ", err.message);
    }


  }

  const handleEmail = (e) => {
    setEmail(e.target.value);
  }
  const handlePassword = (e) => {
    setPassword(e.target.value)
  }
  return (
    <>
      <h1>ADD Admin</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", rowGap: "7px" }}>
        <input type="text" placeholder="Email" value={email} onChange={handleEmail} />

        <input type="password" placeholder="password" value={password} onChange={handlePassword} />
        <button type="submit">Add admin</button>
      </form>

      {/* <p>{response?.message}</p> */}
    </>
  );
}
