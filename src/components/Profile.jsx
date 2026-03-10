import RepoList from "./RepoList";

export default function Profile({ user, repos }) {
  return (
    <div className="text-[#CDD5E0] bg-[#111729] p-6 mt-8 rounded-xl">
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">

        <img
          className="w-28 h-28 rounded-full border-4 border-indigo-500"
          src={user.avatar_url}
          alt={user.login}
        />

        <div>
          <h2 className="text-2xl font-bold">
            {user.name || user.login}
          </h2>

          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
          >
            <p className="text-gray-400">@{user.login}</p>
          </a>

          <p className="mt-2">{user.bio}</p>

          <div className="flex gap-3 mt-4 flex-wrap">

            <span className="bg-[#20293a] px-3 py-1 rounded">
              👥 {user.followers} Followers
            </span>

            <span className="bg-[#20293a] px-3 py-1 rounded">
              ➕ {user.following} Following
            </span>

            {user.location && (
              <span className="bg-[#20293a] px-3 py-1 rounded">
                📍 {user.location}
              </span>
            )}

          </div>

        </div>
      </div>

      <RepoList repos={repos} />
    </div>
  );
}