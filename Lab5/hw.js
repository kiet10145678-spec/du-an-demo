// Mảng lưu trữ tasks
let tasks = [];
let nextId = 1;

// Thêm task (Create)
function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (title === "") return;

    tasks.push({
        id: nextId++,
        title: title,
        completed: false
    });

    input.value = "";
    renderTasks();
}

// Hiển thị task (Read)
function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "done" : "";

        li.innerHTML = `
            <input type="checkbox" ${task.completed ? "checked" : ""} 
                   onchange="toggleTask(${task.id})">
            ${task.title}
            <button onclick="editTask(${task.id})">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;

        list.appendChild(li);
    });
}

// Cập nhật trạng thái (Update)
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    task.completed = !task.completed;
    renderTasks();
}

// Sửa task (Update)
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newTitle = prompt("Edit task:", task.title);

    if (newTitle !== null && newTitle.trim() !== "") {
        task.title = newTitle.trim();
        renderTasks();
    }
}

// Xóa task (Delete)
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}
