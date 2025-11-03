import { criarItemDalista } from "./scripts/criarItemDaLista.js";
import verificarListaVazia from "./scripts/verificarListaVazia.js";

const listaDeCompras = document.getElementById("lista-de-compras");
const botaoAdicionar = document.getElementById("adicionar-item");



// Event listener para o click do botao adicionar.
botaoAdicionar.addEventListener("click", (evento) => {
    evento.preventDefault(); // Previne a ação padrão do envio de formulários.

    const itemDaLista = criarItemDalista();

    // Anexar a linha da lista à lista principal (ul)
    listaDeCompras.appendChild(itemDaLista);

    verificarListaVazia(listaDeCompras);
    
    
});

verificarListaVazia(listaDeCompras);
