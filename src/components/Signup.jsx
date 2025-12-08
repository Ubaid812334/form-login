import { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");

  function handleSignup(e) {
    e.preventDefault();

    if (!name || !email || !password || !confirm) {
      return setMsg("All fields are required!");
    }

    if (password !== confirm) {
      return setMsg("Passwords do not match!");
    }

    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    setMsg("Signup successful!");
  }

  return (
    <div className="bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>

      {msg && <p className="text-red-600 mb-3">{msg}</p>}

      <form onSubmit={handleSignup} className="space-y-3">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-2 rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full border p-2 rounded"
          onChange={(e) => setConfirm(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Signup
        </button>
      </form>
    </div>
  );
}
export default Signup
