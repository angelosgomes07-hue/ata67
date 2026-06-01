class Produto {
    constructor() {
        this.nomeDisplay = document.querySelector('#card-nome');
        this.preview = document.querySelector('#card-preview');
        
        // Atributo de estado do Modo de Edição
        this._estaAtivo = false;

        // Evento de clique com botão direito no preview
        this.preview.addEventListener('contextmenu', (event) => {
            event.preventDefault(); // Impede o menu padrão
            this.alternarStatus();
        });
    }

    // Getter para o atributo estaAtivo()
    estaAtivo() {
        return this._estaAtivo;
    }

    // Método para alternar o status do Modo de Edição
    alternarStatus() {
        this._estaAtivo = !this._estaAtivo;

        if (this._estaAtivo) {
            // Ativa modo de edição - feedback visual
            this.preview.style.border = "3px solid #0066ff";
            this.preview.style.boxShadow = "0 0 0 4px rgba(0, 102, 255, 0.3)";
            this.preview.style.transition = "all 0.3s";
        } else {
            // Desativa modo de edição
            this.preview.style.border = "none";
            this.preview.style.boxShadow = "none";
        }

        console.log(`🔄 Modo de Edição: ${this._estaAtivo ? 'ATIVADO' : 'DESATIVADO'}`);
    }

    atualizarTexto(novoTexto) {
        this.nomeDisplay.textContent = novoTexto;
    }

    mudarCor(novaCor) {
        this.preview.style.backgroundColor = novaCor;
    }
}

// Instanciação
const produto = new Produto();

// Eventos existentes
document.querySelector('#in-nome').addEventListener('input', (event) => {
    produto.atualizarTexto(event.target.value);
});

document.querySelector('#in-cor').addEventListener('input', (event) => {
    produto.mudarCor(event.target.value);
});