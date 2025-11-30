/*Criação de aplicação para Estacionamento(ATV-EBAC)
    
    Mapa de soluções:
    
    #1 - Receber tempo de serviço do usuário
        1.1 - Não Receber valores menores que 1 minuto, nem maiores que 120
            1.1.2 - Criar mensagem para caso isto ocorra
        1.2 - Converter tipo de string para number
    #2 - Fazer função para calcular tempo recebido
        2.1 - O usuario pagara um valor e recebera um tempo fixo 
    #3 - Receber pagamento e devolver troco*/

class veiculoUsuario {
    constructor(motorista, placa, modelo) {
        this.motorista = motorista;
        this.placa = placa;
        this.modelo = modelo;
        this.tipo = null;
    }
    carro() {
        this.tipo = "Carro";
    }
    moto() {
        this.tipo = "Moto";
    }
}

class TempoServico {
    constructor(valorPago) {
        this.valorPago = Number(valorPago) || 0;
        this.preco30 = 1.00;
        this.preco60 = 1.75;
        this.preco120 = 3.00;
    }

    calcularTempo() {
        const v = this.valorPago;

        if (v < this.preco30) {
            return {
                valido: false,
                mensagem: "Valor inválido! O mínimo é R$ 1,00."
            }
        }

        let tempo = 0;
        let precoBase = 0;

        if (v >= this.preco30 && v < this.preco60) {
            tempo = 30;
            precoBase = this.preco30;
        }
        else if (v >= this.preco60 && v < this.preco120) {
            tempo = 60;
            precoBase = this.preco60;
        }
        else {
            tempo = 120;
            precoBase = this.preco120;
        }

        return {
            valido: true,
            tempo: tempo,
            precoBase: precoBase,
            troco: (v - precoBase).toFixed(2)
        }
    }
}

document.getElementById("btnTempo").addEventListener("click", () => {
    const valor = document.getElementById("valorUsuario").value;
    const resultado = document.getElementById("tempoServico");

    const calculadora = new TempoServico(valor);
    const dados = calculadora.calcularTempo();

    if (!dados.valido) {
        resultado.innerText = dados.mensagem;
        return;
    }

    resultado.innerText = `Tempo disponível: ${dados.tempo} minutos`;
})

document.getElementById("btnTroco").addEventListener("click", () => {
    const valor = document.getElementById("valorUsuario").value;
    const resultadoTroco = document.getElementById("valorTroco");

    const calculadora = new TempoServico(valor);
    const dados = calculadora.calcularTempo();

    if (!dados.valido) {
        resultadoTroco.innerText = "";
        return;
    }

    resultadoTroco.innerText = `Seu troco: R$ ${dados.troco}`;
})

function registrarVeiculo() {
    const valorPago = document.getElementById("valorUsuario").value;
    const nome = document.getElementById("nomeUsuario").value;
    const placa = document.getElementById("placaVeiculo").value;
    const modelo = document.getElementById("modeloVeiculo").value;

    const tipoEscolhido = document.querySelector('input[name="tipoVeiculo"]:checked').value;

    if (tipoEscolhido === "Carro") {
        usuario.carro();
    } else {
        usuario.moto();
    }
}