# 🚀 Desafio Full Cycle – Nginx com Node.js e MySQL

> Projeto do curso **Full Cycle**, módulo Docker.  
> O objetivo é praticar a utilização do **Nginx como proxy reverso** em conjunto com uma aplicação **Node.js** e um **banco MySQL** via **Docker Compose**.

---

## 🧩 Descrição do Desafio

Ao acessar o endereço **http://localhost:8080**, o Nginx redireciona a requisição para a aplicação Node.js, que:

1. Conecta-se ao banco MySQL.  
2. Insere um novo registro com um nome aleatório na tabela `people`.  
3. Retorna a resposta HTML:

```html
<h1>Full Cycle Rocks!</h1>
<ul>
  <li>Lista de nomes cadastrados no banco</li>
</ul>
```

---

## 🐳 Como executar o projeto

Com o **Docker** e o **Docker Compose** instalados, basta clonar o repositório e executar:

```bash
docker-compose up -d
```

Após o build e inicialização dos containers, acesse no navegador:

👉 [http://localhost:8080](http://localhost:8080)

Cada atualização da página adiciona um novo nome ao banco e exibe toda a lista.

---

## ⚙️ Estrutura dos serviços

- **nginx** → Proxy reverso que redireciona as requisições HTTP para o container Node.  
- **node** → Aplicação Node.js (Express) que insere e lista nomes no MySQL.  
- **db** → Banco MySQL 8 com criação automática da base `nodedb`.

---

## 📁 Estrutura de pastas

```
.
├── docker-compose.yml
├── node/
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
└── nginx/
    └── default.conf
```

---

## 💾 Volumes e desenvolvimento

O container **node** monta o diretório local como volume (`./node:/usr/src/app`), permitindo editar o código durante o desenvolvimento sem rebuildar a imagem.

---

## 🧠 Tecnologias utilizadas

- **Node.js 20**  
- **Express**  
- **MySQL 8**  
- **Nginx latest**  
- **Docker Compose v3.8**

---

## 🧪 Healthcheck

O serviço **db** possui um *healthcheck* para garantir que o Node só tente se conectar quando o MySQL estiver pronto, evitando erros `ECONNREFUSED`.

---

## ✅ Resultado esperado

- Página acessível em [http://localhost:8080](http://localhost:8080)  
- Mensagem **“Full Cycle Rocks!”** exibida  
- Lista de nomes persistindo no banco  

---

Feito com ❤️ por **@drsavi**  
Parte do curso **Full Cycle** – módulo Docker.