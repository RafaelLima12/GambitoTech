# ♟️ GambitoTech

<p align="center">
  <img src="public/assets/imgs/logo.png" width="180" alt="GambitoTech Logo">
</p>

<p align="center">
  Plataforma web para aprendizado, prática e evolução no xadrez.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white">
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white">
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
</p>

---

## 📖 Sobre o projeto

O **GambitoTech** é uma plataforma web desenvolvida com o objetivo de tornar o aprendizado do xadrez mais acessível e interativo.

A aplicação reúne conteúdos educativos, exercícios práticos e ferramentas para acompanhar a evolução dos jogadores, permitindo que usuários desenvolvam suas habilidades e aprimorem seus conhecimentos sobre o jogo.

Além disso, o projeto busca contribuir com os Objetivos de Desenvolvimento Sustentável (ODS) da ONU:

- **ODS 4 – Educação de Qualidade:** incentivo ao aprendizado por meio de conteúdos e exercícios interativos.
- **ODS 10 – Redução das Desigualdades:** democratização do acesso ao conhecimento sobre xadrez.

## ✨ Funcionalidades

- **Cadastro e login:** criação de contas e autenticação de usuários.
- **Perfil do usuário:** visualização e gerenciamento de informações pessoais.
- **Aulas de xadrez:** conteúdos educativos sobre notação algébrica e conceitos do jogo.
- **Exercícios de notação:** atividades para praticar a identificação e escrita de lances.
- **Exercícios de temas táticos:** desafios para desenvolver o raciocínio estratégico.
- **Sistema de rating:** pontuação que evolui de acordo com o desempenho nos exercícios.
- **Dashboard:** gráficos e indicadores para acompanhar a evolução individual.
- **Tabuleiro interativo:** ambiente para movimentação de peças e prática de xadrez.
- **Inteligência artificial:** análise de lances e auxílio durante partidas por meio da integração com a API da Groq.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Interatividade e funcionalidades |
| Node.js | Ambiente de execução do servidor |
| Express.js | Construção da API e gerenciamento de rotas |
| MySQL | Armazenamento dos dados |
| MySQL2 | Comunicação com o banco de dados |
| Chart.js | Construção de gráficos |
| Groq API | Integração com inteligência artificial |

## 📋 Pré-requisitos

Antes de começar, certifique-se de possuir as seguintes ferramentas instaladas:

- [Node.js](https://nodejs.org/) (versão LTS recomendada).
- [Git](https://git-scm.com/).
- [MySQL Server](https://dev.mysql.com/downloads/mysql/).
- Um cliente para gerenciamento do banco de dados, como [MySQL Workbench](https://dev.mysql.com/downloads/workbench/).

Para utilizar as funcionalidades de inteligência artificial, também será necessária uma chave de API da [Groq](https://console.groq.com/).

## 🚀 Como executar o projeto

### 1. Clone o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/RafaelLima12/GambitoTech.git
```

Entre na pasta do projeto:

```bash
cd GambitoTech
```

### 2. Instale as dependências

Execute o comando:

```bash
npm install
```

Esse comando instalará as dependências necessárias para executar o servidor.

### 3. Configure o banco de dados

Abra o MySQL Workbench ou outro cliente MySQL de sua preferência.

Crie o banco de dados e execute o script SQL disponibilizado no projeto:

```sql
BDGambitoTech.sql
```

O script contém a criação das tabelas necessárias para o funcionamento da aplicação, além de registros iniciais para testes.

**Atenção:** o script SQL principal utiliza `DROP DATABASE IF EXISTS`, portanto, sua execução apaga um banco de dados existente com o mesmo nome. Utilize-o somente em um ambiente de desenvolvimento ou após realizar um backup.

### 4. Configure as variáveis de ambiente

Na raiz do projeto, crie um arquivo chamado `.env.dev`.

Adicione as seguintes variáveis:

```env
AMBIENTE_PROCESSO=desenvolvimento

DB_HOST=localhost
DB_DATABASE=gambitoTech
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_PORT=3306

APP_PORT=3333
APP_HOST=localhost

GROQ_API_KEY=sua_chave_groq
```

**Descrição das variáveis:**

| Variável | Descrição |
|---|---|
| AMBIENTE_PROCESSO | Define o ambiente de execução |
| DB_HOST | Endereço do servidor MySQL |
| DB_DATABASE | Nome do banco de dados |
| DB_USER | Usuário do MySQL |
| DB_PASSWORD | Senha do MySQL |
| DB_PORT | Porta do MySQL |
| APP_PORT | Porta utilizada pelo servidor Node.js |
| APP_HOST | Endereço utilizado na mensagem de inicialização |
| GROQ_API_KEY | Chave de acesso à API da Groq |

Para obter sua chave de API, acesse:

https://console.groq.com/

Crie uma chave e informe seu valor na variável `GROQ_API_KEY`.

**Importante:** nunca compartilhe suas chaves de API ou envie arquivos `.env` para o GitHub. Utilize suas próprias credenciais.

### 5. Execute a aplicação

Com o banco de dados configurado e as variáveis de ambiente preenchidas, execute:

```bash
npm run dev
```

Para executar em modo normal:

```bash
npm start
```

### 6. Acesse a aplicação

Após iniciar o servidor, acesse pelo navegador:

```text
http://localhost:3333
```

Caso tenha alterado a variável `APP_PORT`, substitua `3333` pela porta configurada.

## 📁 Estrutura do projeto

```text
GambitoTech/
│
├── public/
│   ├── assets/
│   │   ├── imgs/
│   │   ├── imgs_aulas/
│   │   ├── imgs_exercicios/
│   │   └── pecas/
│   │
│   ├── css/
│   ├── js/
│   ├── dashboard/
│   ├── index.html
│   ├── login.html
│   └── cadastro.html
│
├── src/
│   ├── config/
│   │   └── iaConfig.js
│   │
│   ├── controllers/
│   │   ├── dashboardController.js
│   │   ├── exercicioController.js
│   │   ├── iaController.js
│   │   └── usuarioController.js
│   │
│   ├── database/
│   │   ├── config.js
│   │   └── script-tabelas.sql
│   │
│   ├── models/
│   ├── routes/
│   │
│   └──
│
├── app.js
├── package.json
├── .env.dev
└── README.md
```

## 🗄️ Banco de dados

O GambitoTech utiliza MySQL para armazenar informações dos usuários, exercícios e histórico de desempenho.

As principais tabelas são:

| Tabela | Descrição |
|---|---|
| usuario | Armazena os dados dos usuários e seus ratings |
| exercicio | Armazena os exercícios disponíveis |
| tipoExercicio | Define as categorias dos exercícios |
| exerciciosRespondidos | Registra as respostas e o desempenho dos usuários |

## 🤖 Inteligência artificial

A aplicação utiliza a API da Groq para integrar recursos de inteligência artificial ao ambiente de xadrez.

Entre as funcionalidades disponíveis estão:

- Análise técnica de lances realizados no tabuleiro.
- Avaliação da qualidade dos movimentos.
- Sugestões de movimentos para dar continuidade às partidas.

Para utilizar esses recursos, é necessário configurar uma chave válida da Groq no arquivo `.env.dev`.

## 📌 Escopo do projeto

O GambitoTech é focado no ensino e na prática individual do xadrez.

**Faz parte do projeto:**
- Plataforma web educativa.
- Cadastro e autenticação de usuários.
- Exercícios interativos.
- Sistema de rating.
- Dashboard de desempenho.
- Conteúdos educativos.

**Não faz parte do escopo:**
- Partidas multiplayer em tempo real.
- Sistema de torneios e campeonatos.

## 👨‍💻 Desenvolvedor

**Rafael Santana Lima**

- GitHub: [@RafaelLima12](https://github.com/RafaelLima12)

---

<p align="center">
  Desenvolvido com ♟️ e dedicação ao aprendizado do xadrez.
</p>
