import { useState } from "react";

export default function RepoList({ repos }) {

  const [visible, setVisible] = useState(6);

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-4">Repositories</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {repos.slice(0, visible).map((repo) => (
          <div
            key={repo.id}
            className="bg-linear-to-r from-[#111729] to-[#1d1b48] p-4 rounded-lg hover:scale-[1.02] transition"
          >
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-lg font-semibold text-indigo-400 hover:underline"
            >
              {repo.name}
            </a>

            <p className="text-gray-400 text-sm mt-1">
              {repo.description || "No description"}
            </p>

            <div className="flex justify-between items-center mt-3 text-sm text-gray-300">
              <div className="flex gap-4">
                <span>⭐ {repo.stargazers_count}</span>
                <span>🍴 {repo.forks_count}</span>

                {repo.language && (
                  <span>💻 {repo.language}</span>
                )}
              </div>
              <span className="text-xs text-gray-400">
                Updated {new Date(repo.updated_at).toLocaleDateString()}
              </span>
            </div>
            
          </div>
        ))}
      </div>
      <button
        onClick={() => setVisible(visible + 6)}
        className="mt-4 bg-indigo-600 px-4 py-2 rounded"
        >
        Show More
      </button>
    </div>
  );
}