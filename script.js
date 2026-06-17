const form = document.querySelector("#survey-form");
const submissionList = document.querySelector("#submission-list");
const storageKey = "developer-survey.submissions";

function loadSubmissions() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function saveSubmissions(submissions) {
  localStorage.setItem(storageKey, JSON.stringify(submissions.slice(0, 5)));
}

function renderSubmissions() {
  const submissions = loadSubmissions();
  if (!submissions.length) {
    submissionList.innerHTML = "<li>No submissions yet.</li>";
    return;
  }

  submissionList.innerHTML = submissions.map((entry) => `
    <li>
      <strong>${entry.name}</strong> likes ${entry.language}.
      Level: ${entry.level}. Interests: ${entry.interests || "none"}.
    </li>
  `).join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const interests = data.getAll("interest").join(", ");
  const submission = {
    name: data.get("name"),
    email: data.get("email"),
    age: data.get("age"),
    language: data.get("language"),
    level: data.get("level"),
    interests,
    comments: data.get("comments"),
  };

  const submissions = [submission, ...loadSubmissions()];
  saveSubmissions(submissions);
  form.reset();
  renderSubmissions();
});

renderSubmissions();
