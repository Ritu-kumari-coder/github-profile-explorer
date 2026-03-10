import { useState } from "react";
import Search from "./components/Search";
import Profile from "./components/Profile";

function App() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async (username) => {
    try {
      setLoading(true);
      setError("");

      const userRes = await fetch(`https://api.github.com/users/${username}`);
      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated`
      );

      if (!userRes.ok) {
        setError("User not found");
        setUser(null);
        setRepos([]);
        return;
      }

      const userData = await userRes.json();
      const repoData = await repoRes.json();

      setUser(userData);
      setRepos(repoData);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl text-white text-center mb-6 font-bold">
        GitHub Profile Explorer
      </h1>

      <Search onSearch={fetchUser} />

      {loading && (
        <p className="text-center text-gray-400 mt-5">
          Loading profile...
        </p>
      )}

      {error && (
        <p className="text-center text-red-400 mt-5">{error}</p>
      )}

      {user && !loading && <Profile user={user} repos={repos} />}
    </div>
  );
}

export default App;