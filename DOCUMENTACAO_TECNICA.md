# Documentação Técnica — MedAgenda

## 1. Visão Geral

O MedAgenda é um sistema web de agendamento médico desenvolvido em HTML, CSS e JavaScript puro, sem dependência de frameworks. Os dados dos médicos são obtidos em tempo real via API externa, e os agendamentos são persistidos no localStorage do navegador.

## 2. Tecnologias Utilizadas

| Tecnologia | Versão | Função |
|---|---|---|
| HTML5 | — | Estrutura das páginas |
| CSS3 | — | Estilização e responsividade |
| JavaScript ES6+ | — | Lógica de negócio e integração com API |
| JSONPlaceholder API | — | Fonte de dados dos médicos |
| localStorage | — | Persistência de agendamentos e cadastros |

## 3. Estrutura de Arquivos

```
medagenda/
├── index.html          Home — lista e busca de médicos
├── detalhes.html       Detalhes do médico e formulário de agendamento
├── consultas.html      Listagem de consultas agendadas
├── admin.html          Área administrativa (CRUD de médicos)
├── css/
│   └── style.css       Folha de estilos global
└── js/
    ├── api.js          Comunicação com a API externa
    ├── index.js        Lógica da página inicial
    ├── detalhes.js     Lógica de agendamento
    ├── consultas.js    Lógica de listagem e cancelamento
    └── admin.js        Lógica do CRUD administrativo
```

## 4. Arquitetura

O sistema segue uma arquitetura simples de front-end estático:

- **`api.js`** centraliza toda a comunicação com a API. As funções `buscarMedicosAPI()` e `buscarMedicoPorId(id)` fazem requisições `fetch` para `https://jsonplaceholder.typicode.com/users` e transformam o retorno no formato interno do sistema.
- Cada página HTML carrega apenas os scripts necessários para sua funcionalidade, mantendo separação de responsabilidades.
- O **localStorage** é usado como banco de dados do lado do cliente: a chave `consultas` armazena os agendamentos e a chave `medicos_admin` armazena os médicos cadastrados no admin.

## 5. Instalação e Execução Local

**Pré-requisitos:** nenhum — basta um navegador moderno.

Para abrir localmente:
1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` diretamente no navegador.

Para rodar com servidor local (necessário para os testes Cypress):
```bash
npm install -g http-server
http-server . -p 3000
```

## 6. Execução dos Testes Automatizados

Os testes estão na pasta `cypress/e2e/` e cobrem 5 cenários principais.

```bash
# Instalar dependências
npm install

# Subir o servidor local (em um terminal)
http-server . -p 3000

# Abrir o Cypress (em outro terminal)
npm run cypress:open
```

## 7. Deploy (GitHub Pages)

1. Suba os arquivos para um repositório público no GitHub.
2. Vá em **Settings → Pages**.
3. Em **Source**, selecione a branch `main` e a pasta `/ (root)`.
4. Clique em **Save**. O sistema ficará disponível em `https://SEU_USUARIO.github.io/NOME_DO_REPO/`.

## 8. API Externa

| Endpoint | Método | Uso |
|---|---|---|
| `/users` | GET | Lista todos os médicos |
| `/users/{id}` | GET | Retorna dados de um médico específico |

Base URL: `https://jsonplaceholder.typicode.com`

O JSONPlaceholder é uma API pública de simulação. Os dados retornados são fictícios e sempre disponíveis, sem necessidade de autenticação.

## 9. Estrutura dos Dados Locais

**Consulta (localStorage: `consultas`)**
```json
{
  "id": 1718000000000,
  "medicoId": 1,
  "medicoNome": "Dr. Leanne Graham",
  "especialidade": "Cardiologista",
  "paciente": "Bruno Santos",
  "data": "2026-07-10",
  "hora": "09:00",
  "status": "agendada"
}
```

**Médico admin (localStorage: `medicos_admin`)**
```json
{
  "id": 1718000000001,
  "nome": "Dr. João Silva",
  "especialidade": "Neurologista",
  "email": "joao@clinica.com",
  "telefone": "(21) 99999-0000"
}
```

## 10. Manutenção

- Para adicionar uma nova página, crie o arquivo HTML e inclua `css/style.css` e os scripts necessários.
- Para trocar a fonte de dados dos médicos, edite apenas o arquivo `js/api.js`.
- Para limpar todos os dados salvos no navegador, abra o Console (F12) e execute: `localStorage.clear()`.
