document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    function createTask(taskText) {
        const li = document.createElement('li');
        li.classList.add('fade-in');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.classList.add('complete-box');

        const span = document.createElement('span');
        span.classList.add('task-text');
        span.textContent = taskText;

        li.appendChild(checkbox);
        li.appendChild(span);
        taskList.appendChild(li);

        checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            if (checkbox.checked) {
                li.classList.add('completed-message');
                li.classList.remove('fade-in');
                
                li.addEventListener('animationend', () => {
                    li.remove();
                });
            }
        });

        span.addEventListener('click', (e) => {
            e.stopPropagation();
            startRename(span, li, checkbox);
        });
    }

    function startRename(span, li, checkbox) {
        const textarea = document.createElement('textarea');
        textarea.classList.add('rename-input');
        textarea.value = span.textContent;
        li.replaceChild(textarea, span);
        textarea.focus();

        const resize = () => {
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;
        };
        textarea.addEventListener('input', resize);
        resize();

        const save = () => {
            const newText = textarea.value.trim() || span.textContent;
            const newSpan = document.createElement('span');
            newSpan.classList.add('task-text');
            newSpan.textContent = newText;

            li.replaceChild(newSpan, textarea);
            newSpan.addEventListener('click', () => startRename(newSpan, li, checkbox));
        };

        textarea.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                save();
            }
        });

        textarea.addEventListener('blur', save);
    }

    addTaskBtn.addEventListener('click', () => {
        const text = taskInput.value.trim();
        if (text) {
            createTask(text);
            taskInput.value = '';
        }
    });

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTaskBtn.click();
    });
});
