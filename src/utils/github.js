import axios from "axios";

export async function getRepos() {
  const token = import.meta.env.GITHUB_TOKEN;
  const user = import.meta.env.GITHUB_USERNAME;

  if (!token) {
    throw new Error("Missing GitHub token");
  }

  const res = await axios.get(
    `https://api.github.com/users/${user}/repos`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json"
      }
    }
  );

  return res.data
    .filter(repo => !repo.fork)
    .sort(
      (a, b) =>
        new Date(b.updated_at) - new Date(a.updated_at)
    );
}
