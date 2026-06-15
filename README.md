# MedAgenda — Sistema de Agendamento Médico

Projeto desenvolvido em **HTML, CSS e JavaScript puro** como migração de um sistema No-Code (Bubble) para código, na disciplina PPE II.

## Como rodar

Basta abrir o arquivo `index.html` em qualquer navegador. Não precisa de servidor ou instalação.

## Páginas

| Arquivo | Descrição |
|---|---|
| `index.html` | Home — lista e busca de médicos (API externa) |
| `detalhes.html?id=N` | Detalhes do médico + formulário de agendamento |
| `consultas.html` | Consultas agendadas com filtro e cancelamento |
| `admin.html` | Admin — cadastro e edição de médicos |

## Tecnologias

- **HTML5** — estrutura semântica e modular
- **CSS3** — estilo responsivo sem frameworks
- **JavaScript ES6+** — lógica separada por módulos
- **API externa:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) — fornece os dados dos médicos via `fetch`
- **localStorage** — persiste agendamentos e cadastros do admin no navegador

## Melhorias em relação ao No-Code (Bubble)

- Validação de conflito de horário (mesmo médico, mesma data/hora não pode ser agendado duas vezes)
- Data mínima bloqueada no passado
- Filtro de status nas consultas (Agendada / Cancelada)
- Código totalmente aberto, sem dependência de plataforma paga
