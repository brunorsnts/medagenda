# Guia do Usuário — MedAgenda

## O que é o MedAgenda?

O MedAgenda é um sistema web para agendamento de consultas médicas. Você pode buscar médicos por nome ou especialidade, ver os detalhes de cada profissional, agendar consultas e acompanhar seus agendamentos.

---

## Páginas do Sistema

### 🏠 Página Inicial — Lista de Médicos

Ao abrir o sistema, você verá uma lista com todos os médicos disponíveis.

**Como buscar um médico:**
1. Digite o nome do médico ou a especialidade no campo de busca no topo da página.
2. A lista é filtrada automaticamente enquanto você digita.
3. Para ver todos os médicos novamente, apague o texto do campo.

**Como acessar os detalhes de um médico:**
- Clique no botão **"Ver detalhes"** no cartão do médico desejado.

---

### 👨‍⚕️ Detalhes do Médico e Agendamento

Nesta página você encontra as informações do médico selecionado e pode agendar uma consulta.

**Como agendar uma consulta:**
1. Preencha seu **nome completo** no campo "Seu nome completo".
2. Selecione a **data** desejada (não é possível selecionar datas no passado).
3. Escolha o **horário** disponível no menu suspenso.
4. Clique em **"Confirmar Agendamento"**.

**Mensagens possíveis:**
- ✅ *"Consulta agendada com sucesso!"* — o agendamento foi realizado.
- ❌ *"Preencha todos os campos."* — algum campo está vazio.
- ⚠️ *"Esse horário já está ocupado para este médico."* — escolha outro horário.

---

### 📋 Minhas Consultas

Aqui você acompanha todos os seus agendamentos.

**Como filtrar as consultas:**
- Use o menu **"Filtrar por status"** para ver apenas as consultas agendadas ou apenas as canceladas.

**Como cancelar uma consulta:**
1. Localize a consulta que deseja cancelar.
2. Clique no botão **"Cancelar"**.
3. O status da consulta muda para "Cancelada" imediatamente.

> **Atenção:** o cancelamento é imediato e não pode ser desfeito.

---

### ⚙️ Área Administrativa — Gestão de Médicos

Esta área é destinada à equipe da clínica para gerenciar o cadastro de médicos.

**Como cadastrar um novo médico:**
1. Clique no botão **"+ Novo Médico"**.
2. Preencha nome, especialidade, e-mail e telefone.
3. Clique em **"Salvar"**.
4. O médico aparecerá na lista abaixo.

**Como editar um médico:**
1. Clique no botão **✏️ Editar** no cartão do médico.
2. Altere as informações desejadas no formulário.
3. Clique em **"Salvar"**.

**Como excluir um médico:**
1. Clique no botão **🗑️ Excluir** no cartão do médico.
2. Confirme a exclusão na janela que aparecer.

---

## Perguntas Frequentes

**Os dados ficam salvos se eu fechar o navegador?**
Sim. Os agendamentos e os médicos cadastrados no admin ficam salvos no seu navegador (localStorage) e permanecem mesmo após fechar e reabrir.

**Como apagar todos os dados e começar do zero?**
Abra o Console do navegador (F12 → aba Console) e digite `localStorage.clear()` e pressione Enter.

**Os médicos da lista principal são reais?**
Não. Os dados da lista principal vêm de uma API de simulação (JSONPlaceholder) e são fictícios, criados apenas para demonstração do sistema.

**Posso usar o sistema no celular?**
Sim. O sistema é responsivo e funciona em dispositivos móveis.
