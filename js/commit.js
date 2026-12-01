
const projectData = [
    document.querySelector('h2.first-project-name'),
    document.querySelector('h2.second-project-name'),
    document.querySelector('h2.third-project-name')
];

const commitData = document.querySelectorAll('.github-box .commit-message');

const getCommit = async () => {
    try {
        const headers = {
            "Accept": "application/vnd.github+json"
        };

        const reposResponse = await fetch(
            "https://api.github.com/orgs/LithiumTeam/repos?per_page=100",
            { headers }
        );

        if (!reposResponse.ok) {
            throw new Error(`Repositories Error: ${reposResponse.status}`);
        }

        const repos = await reposResponse.json();

        const results = await Promise.all(
            repos.map(async repo => {
                const response = await fetch(
                    `https://api.github.com/repos/LithiumTeam/${repo.name}/commits?per_page=3`,
                    { headers }
                );

                if (!response.ok) return [];

                const data = await response.json();

                return data.map(commit => ({
                    project: repo.name,
                    message: commit.commit.message,
                    author: commit.commit.author?.name,
                    username: commit.author?.login || null,
                    date: commit.commit.author?.date,
                    sha: commit.sha
                }));
            })
        );

        const commits = results
            .flat()
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 3);

        commits.forEach((commit, index) => {
            const element = projectData[index];

            if (element) {
                element.textContent = commit.project;
                element.dataset.filled = "true";
            }

            const commitElement = commitData[index];

            if (commitElement) {
                commitElement.textContent = commit.message.split('\n')[0] || '—';
                commitElement.dataset.filled = "true";
            }
        });

        console.log("Last 3 commits:", commits);

    } catch (error) {
        console.error("GitHub API Error:", error);
    }
};

getCommit();

setInterval(getCommit, 3 * 60 * 60 * 1000);
