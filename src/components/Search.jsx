import { useState } from "react";

export default function Search({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username);
      setUsername("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center gap-3"
    >
      <input
        type="text"
        placeholder="Search GitHub username..."
        className="bg-[#364153] w-72 md:w-96 h-12 text-[#CDD5E0] rounded-lg px-4 outline-none focus:ring-2 focus:ring-indigo-500"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 rounded-lg transition"
        type="submit"
      >
        Search
      </button>
    </form>
  );
}