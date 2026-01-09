function setDay(input) {
    const box = input.closest(".day-box");
    const dayName = box.querySelector(".day-name");
    const date = new Date(input.value);

    if (!isNaN(date)) {
        dayName.textContent = date.toLocaleDateString("en-US", {
            weekday: "long"
        });
    }
}

function addTask(button) {
    const box = button.closest(".day-box");
    const input = box.querySelector(".add-task input");
    const list = box.querySelector(".task-list");

    if (input.value.trim() === "") return;

    const li = document.createElement("li");
    li.className = "task-item";

    li.innerHTML = `
        <div class="task-top">
            <div class="task-left">
                <input type="checkbox" onchange="toggleTask(this)">
                <span class="task-text">${input.value}</span>
            </div>
            <div class="task-actions">
                <button onclick="editTask(this)">✏️</button>
                <button onclick="deleteTask(this)">🗑️</button>
                <button onclick="addSubtask(this)">➕</button>
            </div>
        </div>
        <div class="subtask-list"></div>
    `;

    list.appendChild(li);
    input.value = "";
}

function toggleTask(cb) {
    const text = cb.nextElementSibling;
    text.classList.toggle("completed");
}

function deleteTask(btn) {
    btn.closest(".task-item").remove();
}

function editTask(btn) {
    const text = btn.closest(".task-item").querySelector(".task-text");
    const updated = prompt("Edit task:", text.textContent);
    if (updated) text.textContent = updated;
}

function addSubtask(btn) {
    const list = btn.closest(".task-item").querySelector(".subtask-list");
    const text = prompt("Enter subtask");
    if (!text) return;

    const div = document.createElement("div");
    div.className = "subtask";
    div.innerHTML = `<input type="checkbox"> <span>${text}</span>`;
    list.appendChild(div);
}
