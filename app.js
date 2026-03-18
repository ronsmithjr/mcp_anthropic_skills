document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // Theme toggle logic
    const themeToggle = document.getElementById('theme-toggle');
    const THEME_KEY = 'theme-preference';

    function setTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    }

    function getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function loadTheme() {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === 'dark' || saved === 'light') {
            setTheme(saved);
        } else {
            setTheme(getSystemTheme());
        }
    }

    function toggleTheme() {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    loadTheme();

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
