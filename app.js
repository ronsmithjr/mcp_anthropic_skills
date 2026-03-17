document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    function createTodoItem(text) {
        const li = document.createElement('li');
        li.className = 'todo-item';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';

        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = text;

        // Toggle completed state on checkbox change
        checkbox.onchange = function() {
            span.classList.toggle('completed', checkbox.checked);
        };

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.textContent = 'Delete';
        delBtn.onclick = function() {
            todoList.removeChild(li);
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        return li;
    }

    addBtn.addEventListener('click', function() {
        const value = input.value.trim();
        if (value) {
            const todoItem = createTodoItem(value);
            todoList.appendChild(todoItem);
            input.value = '';
            input.focus();
        }
    });

    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            addBtn.click();
        }
    });
});
