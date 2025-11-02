const todoInput = document.querySelector('#todoInput');
const addButton = document.querySelector('#addButton');
const todoList = document.querySelector('#todoList');
const statsElement = document.querySelector('#stats');
const clearAllButton = document.querySelector('#clearAllButton');
const inputField = document.querySelector('.inputField');

function updateStats() {
    const totalTasks = todoList.children.length;
    statsElement.textContent = `Bạn có ${totalTasks} công việc đang chờ.`;

    if (totalTasks > 0) {
        clearAllButton.style.display = 'block';
        todoList.parentElement.style.display = 'block';
    } else {
        clearAllButton.style.display = 'none';
        todoList.parentElement.style.display = 'none';
    }
}

function addTodo() {
    const todoText = todoInput.value.trim();

    let errorMessage = document.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }

    if (todoText === "") {
        errorMessage = document.createElement('div');
        errorMessage.classList.add('error-message');
        errorMessage.textContent = "Vui lòng nhập nội dung!";
        inputField.insertAdjacentElement('afterend', errorMessage);
        return;
    }

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = todoText;
    li.appendChild(span);

    const deleteButton = document.createElement('button');
    deleteButton.classList.add('delete-btn');
    deleteButton.textContent = 'Xóa';

    deleteButton.addEventListener('click', function () {
        li.remove();
        updateStats();
    });

    li.appendChild(deleteButton);
    todoList.appendChild(li);

    todoInput.value = '';

    updateStats();
}

addButton.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

clearAllButton.addEventListener('click', function () {
    todoList.innerHTML = '';
    updateStats();
});

document.addEventListener('DOMContentLoaded', updateStats);