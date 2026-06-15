const params = new URLSearchParams(location.search);
const id = params.get('id');

function salvarAgendamento(agendamento) {
  const lista = JSON.parse(localStorage.getItem('consultas') || '[]');
  const conflito = lista.find(c =>
    c.medicoId === agendamento.medicoId &&
    c.data === agendamento.data &&
    c.hora === agendamento.hora &&
    c.status === 'agendada'
  );
  if (conflito) return false;
  lista.push(agendamento);
  localStorage.setItem('consultas', JSON.stringify(lista));
  return true;
}

if (!id) {
  document.getElementById('detalhe-medico').innerHTML =
    '<p class="vazio">Médico não informado.</p>';
} else {
  buscarMedicoPorId(id).then(m => {
    document.getElementById('detalhe-medico').innerHTML = `
      <div class="avatar-grande">👨‍⚕️</div>
      <h2>${m.nome}</h2>
      <span class="tag-especialidade">${m.especialidade}</span>
      <div class="contato">
        <span>✉️ ${m.email}</span>
        <span>📞 ${m.telefone}</span>
        <span>📍 ${m.cidade}</span>
      </div>
    `;
    document.getElementById('form-agendamento').style.display = 'block';
    document.getElementById('data').min = new Date().toISOString().split('T')[0];

    document.getElementById('btn-agendar').addEventListener('click', () => {
      const paciente = document.getElementById('paciente').value.trim();
      const data = document.getElementById('data').value;
      const hora = document.getElementById('hora').value;
      const msg = document.getElementById('msg-agendamento');

      if (!paciente || !data || !hora) {
        msg.textContent = 'Preencha todos os campos.';
        msg.className = 'msg erro';
        return;
      }

      const ok = salvarAgendamento({
        id: Date.now(),
        medicoId: m.id,
        medicoNome: m.nome,
        especialidade: m.especialidade,
        paciente,
        data,
        hora,
        status: 'agendada'
      });

      if (ok) {
        msg.textContent = '✅ Consulta agendada com sucesso!';
        msg.className = 'msg sucesso';
        document.getElementById('paciente').value = '';
        document.getElementById('data').value = '';
        document.getElementById('hora').value = '';
      } else {
        msg.textContent = '⚠️ Esse horário já está ocupado para este médico.';
        msg.className = 'msg erro';
      }
    });
  }).catch(() => {
    document.getElementById('detalhe-medico').innerHTML =
      '<p class="vazio">Erro ao carregar médico.</p>';
  });
}
