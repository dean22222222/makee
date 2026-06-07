let users = JSON.parse(localStorage.getItem("users")) || [];

function login() {
  const name = document.getElementById("username").value;
  const interests = document.getElementById("interest").value
    .toLowerCase()
    .split(",")
    .map(i => i.trim());

  const user = { name, interests };
  users.push(user);

  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("login").style.display = "none";
  document.getElementById("app").style.display = "block";
  document.getElementById("userDisplay").innerText = name;

  findMatches(user);
}

function findMatches(currentUser) {
  const matchList = document.getElementById("matches");
  matchList.innerHTML = "";

  users.forEach(user => {
    if (user.name !== currentUser.name) {
      const common = user.interests.filter(i =>
        currentUser.interests.includes(i)
      );

      if (common.length > 0) {
        const li = document.createElement("li");
        li.innerText = `${user.name} (Shared: ${common.join(", ")})`;
        matchList.appendChild(li);
      }
    }
  });
}

function sendMessage() {
  const msg = document.getElementById("message").value;
  const chatBox = document.getElementById("chatBox");

  const p = document.createElement("p");
  p.innerText = msg;
  chatBox.appendChild(p);

  document.getElementById("message").value = "";
}
