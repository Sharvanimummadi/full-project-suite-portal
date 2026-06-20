const inputField = document.getElementById('todo-input');
const triggerBtn = document.getElementById('commit-btn');
const displayList = document.getElementById('render-target');

document.addEventListener('DOMContentLoaded', bootstrapViewState);
triggerBtn.addEventListener('click', appendTaskAction);
inputField.addEventListener('keypress', (e) => { if (e.key === 'Enter') appendTaskAction(); });

function appendTaskAction() {
    const rawText = inputField.value.trim();
    if (!rawText) return;
    injectNodeToDOM(rawText);
    commitToStorage(rawText);
    inputField.value = "";
}

function injectNodeToDOM(value) {
    const li = document.createElement('li');
    li.textContent = value;
    const btn = document.createElement('button');
    btn.textContent = 'Dismiss';
    btn.className = 'del-action';
    btn.onclick = () => { li.remove(); evictFromStorage(value); };
    li.appendChild(btn);
    displayList.appendChild(li);
}

function commitToStorage(value) {
    const store = getArrayPayload();
    store.push(value);
    localStorage.setItem('dashboard_todos', JSON.stringify(store));
}

function evictFromStorage(value) {
    let store = getArrayPayload();
    store = store.filter(element => element !== value);
    localStorage.setItem('dashboard_todos', JSON.stringify(store));
}

function bootstrapViewState() {
    getArrayPayload().forEach(element => injectNodeToDOM(element));
}

function getArrayPayload() {
    const collection = localStorage.getItem('dashboard_todos');
    return collection ? JSON.parse(collection) : [];
}