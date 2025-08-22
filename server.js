import express from "express";
import personagens from "./src/data/personagem.js"

const app = express();
app.use(express.json());

const serverPort = 3003

app.get("/", (req, res) => {
    res.send(`Bem vindo ao servidor do senhor dos aneis`);
});

app.get("/personagens", (req, res) => {
    res.json(personagens)
})

app.get("/personagem/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

    if(personagem) {
        res.status(200).json(personagem);
    } else {
        res.status(404).json({
            mensagem: "Personagem não encontrado"
        })
    }
});

app.get("/personagem/nome/:nome", (req, res) => {
    let nome = req.params.nome
    nome = nome.toLowerCase()

    const nomeFiltrados = personagens.filter(p => p.nome.toLowerCase().includes(nome));

    if(nomeFiltrados) {
        res.status(200).json(nomeFiltrados);
    } else {
        res.status(404).json({
            mensagem: "Personagem não encontrado"
        })
    }
});

app.get("/personagem/raca/:raca", (req, res) => {
    let raca = req.params.raca
    raca = raca.toLowerCase()

    const racaFiltradas = personagens.filter(p => p.raca.toLowerCase().includes(raca));

    if(raca) {
        res.status(200).json(racaFiltradas);
    } else {
        res.status(404).json({
            mensagem: "raça não encontrado"
        })
    }
});

app.get("/personagem/vivo/:sim", (req, res) => {
    const personagensVivos = personagens.filter(p => p.vivo === true)

    if(personagensVivos) {
        res.status(200).json(personagensVivos);
    } else {
        res.status(404).json({
            mensagem: "Não tem bruxos vivos"
        })
    }
});

app.listen(serverPort, () => {
    console.log(`Servidor rodando na porta ${serverPort}`);
});