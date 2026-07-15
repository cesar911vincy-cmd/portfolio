const todoInput = document.getElementById('todo-input');
const todoBtn = document.getElementById('todo-btn');
const todoList = document.getElementById('todo-list');

let taches = JSON.parse(localStorage.getItem('mesTaches')) || [];

function sauvegarderEtAfficher() {
    localStorage.setItem('mesTaches', JSON.stringify(taches));
    todoList.innerHTML = '';
    
    taches.forEach((tache, index) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML = `
            <span>${tache}</span>
            <button onclick="supprimerTache(${index})" class="delete-btn">Supprimer</button>
        `;
        todoList.appendChild(li);
    });
}

todoBtn.addEventListener('click', () => {
    const texte = todoInput.value.trim();
    if (texte !== '') {
        taches.push(texte);
        todoInput.value = '';
        sauvegarderEtAfficher();
    }
});

// Permet d'ajouter une tâche en appuyant sur la touche "Entrée"
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        todoBtn.click();
    }
});

window.supprimerTache = function(index) {
    taches.splice(index, 1);
    sauvegarderEtAfficher();
};

document.addEventListener('DOMContentLoaded', sauvegarderEtAfficher);