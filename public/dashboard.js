document.addEventListener('DOMContentLoaded', () => {
    const resumoDiv = document.getElementById('resumo-estoque');
    const tabelaHistorico = document.getElementById('tabelaHistorico').querySelector('tbody');

    const buscarDados = async () => {
        try {
            const response = await fetch('/estoque');
            const estoque = await response.json();

            // Lógica para o resumo do estoque
            if (estoque.length > 0) {
                let totalItens = 0;
                let materiaisCadastrados = 0;
                const materiaisUnicos = new Set();
                
                estoque.forEach(item => {
                    totalItens += item.quantidade;
                    materiaisUnicos.add(item.material);
                });
                materiaisCadastrados = materiaisUnicos.size;

                resumoDiv.innerHTML = `
                    <p><strong>Total de itens em estoque:</strong> ${totalItens}</p>
                    <p><strong>Número de materiais diferentes:</strong> ${materiaisCadastrados}</p>
                `;
            } else {
                resumoDiv.innerHTML = '<p>Não há itens no estoque.</p>';
            }

            // Lógica para o histórico de movimentação (por enquanto, usaremos o próprio estoque)
            tabelaHistorico.innerHTML = '';
            estoque.forEach(item => {
                const row = tabelaHistorico.insertRow();
                row.insertCell(0).textContent = item.material;
                row.insertCell(1).textContent = item.quantidade;
                row.insertCell(2).textContent = new Date().toLocaleString(); // Data de hoje
                row.insertCell(3).textContent = 'Entrada'; // Por enquanto, só temos entrada
            });

        } catch (error) {
            console.error('Erro ao buscar dados do dashboard:', error);
        }
    };

    // Atualiza os dados a cada 5 segundos
    setInterval(buscarDados, 5000);
    // Chama a função uma vez ao carregar a página
    buscarDados();
});