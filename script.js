var input = document.getElementById("taskInput");
var btn = document.getElementById("addTaskBtn");
var lista = document.getElementById("taskList");

var tasks = JSON.parse(localStorage.getItem("tasks")) || ["Estudar HTML", "Aprender JavaScript"];

function atualizarLista() {
    lista.innerHTML = "";
    localStorage.setItem("tasks", JSON.stringify(tasks));
    
    tasks.forEach(function(tarefaTexto, index) {
        var li = document.createElement("li");
        li.textContent = tarefaTexto + " ";
        
        var btnRemover = document.createElement("button");
        btnRemover.textContent = "X";
        
        btnRemover.addEventListener("click", function() {
            tasks.splice(index, 1);
            atualizarLista();
        });
        
        li.appendChild(btnRemover);
        lista.appendChild(li);
    });
}

btn.addEventListener("click", function() {
    var texto = input.value.trim();
    
    if (texto === "") {
        alert("Não é possível adicionar uma tarefa vazia! Por favor, digite alguma coisa.");
        return;
    }
    
    tasks.push(texto);
    input.value = "";
    atualizarLista();
});

atualizarLista();