import { useState } from "react";

export function DeleteAdmin() {
  const [email, setEmail] = useState('');

  // console.log(location.state.message)

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:4000/admin/delete-admin', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email }),
        credentials: "include"

      })

      const data = await res.json()
      // setResponse(data);
 

    } catch (err) {
      console.log("Failed to Delete new admin: ", err.message);
    }


  }

  const handleEmail = (e) => {
    setEmail(e.target.value);
  }
 
  return (
    <>
      <h1>Delete Admin</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", rowGap: "7px" }}>
        <input type="email" placeholder="Email" value={email} onChange={handleEmail} />

        <button type="submit">Delete admin</button>
      </form>

    </>
  );
}
