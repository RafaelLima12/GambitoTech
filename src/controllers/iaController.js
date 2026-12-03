var client = require("../config/iaConfig");

async function analisar(req, res) {
    const lance = req.body.pergunta;
    const input = `Você é um analista técnico de xadrez do site GambitoTech.
                            O lance jogado no tabuleiro foi: ${lance}
                            Analise este lance de forma EXTREMAMENTE CURTA E OBJETIVA. Responda ESTRITAMENTE no formato abaixo, limitando-se a no máximo duas frases por tópico:

                            Resumo: [Descreva em até 2 frases a estratégia do lance, as casas controladas e o nome da abertura].
                            Avaliação: [Dê uma classificação direta (ex: Excelente, Bom, Erro) e avalie tecnicamente em apenas 1 frase].`;

    try {
        const response = await client.responses.create({
            model: "openai/gpt-oss-20b",
            input: input,
            temperature: 0.1
        });

        const respostaIA = response.output_text;

        if (!respostaIA) {
            throw new Error('A IA não retornou uma resposta.');
        }

        // const resultado = JSON.parse(respostaIA);

        return res.status(200).send(respostaIA);

    } catch (erro) {
        console.error('Erro ao consultar a IA para análise:', erro);
        return res.status(500).json({
            erro: 'Não foi possível gerar a análise da IA.'
        });

    }
}

async function jogar(req, res) {
    const historico = req.body.historico;
    const input = `Você é uma engine de xadrez jogando com as peças pretas.
                            O histórico da partida é: ${historico}
                            Seu objetivo é fazer o próximo lance lógico para as pretas.
                            Responda ESTRITAMENTE no formato: [casa_origem] [casa_destino] [notacao_original]. Exemplo: e7 e5 e5
                            NÃO ESCREVA MAIS NADA.`;

    try {
        const response = await client.responses.create({
            model: "openai/gpt-oss-20b",
            input: input,
            temperature: 0.1
        });

        const respostaIA = response.output_text;

        if (!respostaIA) {
            throw new Error('A IA não retornou uma resposta.');
        }
        // const resultado = JSON.parse(respostaIA);

        console.log(respostaIA);
        return res.status(200).send(respostaIA);

    } catch (erro) {
        console.error('Erro ao consultar a IA para análise:', erro);
        return res.status(500).json({
            erro: 'Não foi possível gerar a análise da IA.'
        });

    }
}

module.exports = {
    analisar,
    jogar
}