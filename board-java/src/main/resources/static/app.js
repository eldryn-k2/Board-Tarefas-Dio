async function fetchTasks() {
  const res = await fetch('/api/tasks');
  const data = await res.json();
  render(data);
}

function el(tag, attrs = {}, children = []) {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.substring(2), v);
    else e.setAttribute(k, v);
  });
  children.forEach(c => e.append(typeof c === 'string' ? document.createTextNode(c) : c));
  return e;
}

function card(task) {
  return el('div', { class: 'card' }, [
    el('strong', {}, [task.title]),
    el('small', {}, [task.description || 'sem descrição']),
    el('div', { class: 'actions' }, [
      el('button', { class: 'link', onclick: () => move(task, 'todo') }, ['A Fazer']),
      el('button', { class: 'link', onclick: () => move(task, 'doing') }, ['Fazendo']),
      el('button', { class: 'link', onclick: () => move(task, 'done') }, ['Feito']),
      el('button', { class: 'link', onclick: () => del(task.id) }, ['Excluir']),
    ])
  ]);
}

function render(tasks) {
  const groups = { todo: [], doing: [], done: [] };
  tasks.forEach(t => groups[t.status].push(t));
  ['todo','doing','done'].forEach(s => {
    const list = document.getElementById(s);
    list.innerHTML = '';
    groups[s].forEach(t => list.append(card(t)));
  });
}

async function move(task, status) {
  await fetch('/api/tasks/' + task.id, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  fetchTasks();
}

async function del(id) {
  await fetch('/api/tasks/' + id, { method: 'DELETE' });
  fetchTasks();
}

document.getElementById('new-task').addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('desc').value.trim();
  if (!title) return;
  await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description })
  });
  e.target.reset();
  fetchTasks();
});

fetchTasks();
