document.addEventListener('DOMContentLoaded', () => {
    const tabelaEstoque = document.getElementById('tabelaEstoque').querySelector('tbody');

    // Função para buscar e exibir os dados do estoque
    const buscarEstoque = async () => {
        try {
            const response = await fetch('/estoque');
            const estoque = await response.json();
            
            // Limpa a tabela antes de adicionar os novos dados
            tabelaEstoque.innerHTML = '';
            
            estoque.forEach(item => {
                const row = tabelaEstoque.insertRow();
                const cellMaterial = row.insertCell(0);
                const cellQuantidade = row.insertCell(1);
                
                cellMaterial.textContent = item.material;
                cellQuantidade.textContent = item.quantidade;
            });
        } catch (error) {
            console.error('Erro ao buscar estoque:', error);
        }
    };

    // Atualiza a tabela a cada 5 segundos
    setInterval(buscarEstoque, 5000);
    // Chama a função uma vez ao carregar a página
    buscarEstoque();
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});