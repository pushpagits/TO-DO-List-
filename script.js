document.getElementById('add-task-btn').addEventListener('click', addTask);
document.getElementById('task-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const input = document.getElementById('task-input');
    const taskText = input.value.trim();
    if (taskText !== '') {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.addEventListener('change', function() {
            li.classList.toggle('completed', this.checked);
        });
        li.appendChild(checkbox);
        li.appendChild(document.createTextNode(taskText));
        document.getElementById('task-list').appendChild(li);
        input.value = '';
    }
}
