// URL da API
const apiUrl = "https://crudcrud.com/api/643f8542d87b480ab795bf7eeaf77180/clientes";
const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

// Carrega os clientes
async function carregarClientes() {
    try {
        const resposta = await fetch(apiUrl);
        const clientes = await resposta.json();

        // limpa a lista

        lista.innerHTML = "";

        clientes.forEach(cliente => {
            const li = document.createElement("li");
            li.innerHTML = `
                ${cliente.Nome} - ${cliente.email}
                <button class="excluir" data-id="${cliente.id}">Excluir</button>
            `;
            lista.appendChild(li);
        });

        // Adiciona o evento de exclusão
        document.querySelectorAll(".excluir").forEach(botao => {
            botao.addEventListener("click", async (e) => {
                const id = e.target.getAttribute("data-id");
                if (confirm("Deseja realmente excluir este cliente?")) {
                    await excluirCliente(id);
                }
            });
        });
    } catch (erro) {
        console.error("Erro ao carregar clientes:", erro);
    }
}

// Cadastra um cliente novo
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const novoCliente = {
        Nome: document.getElementById("Nome").value,
        email: document.getElementById("email").value
    };

    try {
        await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoCliente)
        });

        form.reset();
        carregarClientes();
    } catch (erro) {
        console.error("Erro ao cadastrar cliente:", erro);
    }
});

// Exclui cliente da API
async function excluirCliente(id) {
    try {
        await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
        carregarClientes(); // atualiza lista após exclusão
    } catch (erro) {
        console.error("Erro ao excluir cliente:", erro);
    }
}

// Inicializa a lista
carregarClientes();
