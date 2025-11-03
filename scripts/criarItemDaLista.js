import gerarDiaDaSemana  from "./gerarDiaDaSemana.js";
const inputItem = document.getElementById("input-item");
let contador = 0;

export function criarItemDalista() {
   

    if (inputItem.value.trim() === "") { 
        alert("Por favor, insira um item!");
        return;
    }

    const dataCompleta = gerarDiaDaSemana();

    // Criação do Item da Lista (li) e Container.
    const itemDaLista = document.createElement("li"); 
    const containerItemDaLista = document.createElement("div"); 
    containerItemDaLista.classList.add("lista-item-container");

    //  Criação do Checkbox.
    const inputCheckBox = document.createElement("input"); 
    inputCheckBox.type = "checkbox"; 
    inputCheckBox.id = "checkbox-" + contador++; 

    //  Criação do Texto do Item 
    const nomeItem = document.createElement("p"); 
    nomeItem.innerText = inputItem.value; 


    const itemData = document.createElement("p"); 
    itemData.innerText = dataCompleta;
    itemData.classList.add("texto-data"); 

    

    // Anexar checkbox e nome ao container
    containerItemDaLista.appendChild(inputCheckBox); 
    containerItemDaLista.appendChild(nomeItem);

    // Anexar o container e a data à linha da lista (li)
    itemDaLista.appendChild(containerItemDaLista);
    
    
    itemDaLista.appendChild(itemData); 
    
    
    // Event Listener para Checkbox 
    inputCheckBox.addEventListener("change", function(){ 
        if(inputCheckBox.checked){
            
            nomeItem.style.textDecoration = "line-through";
        }else{
            nomeItem.style.textDecoration = "none";
        }
    });

    inputItem.value = ""; // Limpa o campo após adicionar
    return itemDaLista;
}
