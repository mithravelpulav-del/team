let users = [
    { id: 1, name: "Alex Rivers", role: "Senior Developer", available: true },
    { id: 2, name: "Samantha Chen", role: "UX Designer", available: false },
    { id: 3, name: "Jordan Taylor", role: "Project Manager", available: true },
    { id: 4, name: "Maria Garcia", role: "Marketing Lead", available: false }
];

function renderUsers() {
    const container = document.getElementById("userList");
    container.innerHTML = "";

    users.forEach(user => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <div>
                <h3>${user.name}</h3>
                <p>${user.role}</p>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <span class="status ${user.available ? "available" : "busy"}">
                    ${user.available ? "AVAILABLE" : "BUSY"}
                </span>
                <button onclick="toggleStatus(${user.id})">Toggle</button>
            </div>
        `;

        container.appendChild(div);
    });
}

function toggleStatus(id) {
    users = users.map(user => {
        if (user.id === id) {
            user.available = !user.available;
        }
        return user;
    });

    renderUsers();
}

renderUsers();