const ESPECIALIDADES_ADMIN = [
  'Cardiologista', 'Dermatologista', 'Ortopedista', 'Pediatra',
  'Neurologista', 'Oftalmologista', 'Psiquiatra', 'Endocrinologista',
  'Ginecologista', 'Clínico Geral'
];

function getMedicos() {
  return JSON.parse(localStorage.getItem('medicos_admin') || '[]');
}

function salvarMedicos(lista) {
  localStorage.setItem('medicos_admin', JSON.stringify(lista));
}

function renderAdmin() {
  const medicos = getMedicos();
  const container = document.getElementById('lista-admin');
  if (medicos.length === 0) {
    container.innerHTML = '<p class="vazio">Nenhum médico cadastrado ainda.</p>';
    return;
  }
  container.innerHTML = medicos.map(m => `
    <div class="card-medico">
      <div class="avatar">👨‍⚕️</div>
      <h3>${m.nome}</h3>
      <p class="especialidade">${m.especialidade}</p>
      <p class="info-extra">✉️ ${m.email}</p>
      <p class="info-extra">📞 ${m.telefone}</p>
      <div class="card-acoes">
        <button class="btn-editar" onclick="editar(${m.id})">✏️ Editar</button>
        <button class="btn-excluir" onclick="excluir(${m.id})">🗑️ Excluir</button>
      </div>
    </div>
  `).join('');
}

function mostrarForm(medico) {
  document.getElementById('form-medico').style.display = 'block';
  document.getElementById('msg-admin').textContent = '';
  if (medico) {
    document.getElementById('form-titulo').textContent = 'Editar Médico';
    document.getElementById('med-id').value = medico.id;
    document.getElementById('med-nome').value = medico.nome;
    document.getElementById('med-especialidade').value = medico.especialidade;
    document.getElementById('med-email').value = medico.email;
    document.getElementById('med-telefone').value = medico.telefone;
  } else {
    document.getElementById('form-titulo').textContent = 'Novo Médico';
    document.getElementById('med-id').value = '';
    document.getElementById('med-nome').value = '';
    document.getElementById('med-especialidade').value = '';
    document.getElementById('med-email').value = '';
    document.getElementById('med-telefone').value = '';
  }
}

function editar(id) {
  const medico = getMedicos().find(m => m.id === id);
  if (medico) mostrarForm(medico);
}

function excluir(id) {
  if (!confirm('Confirma a exclusão deste médico?')) return;
  salvarMedicos(getMedicos().filter(m => m.id !== id));
  renderAdmin();
}

document.getElementById('btn-novo').addEventListener('click', () => mostrarForm(null));

document.getElementById('btn-cancelar').addEventListener('click', () => {
  document.getElementById('form-medico').style.display = 'none';
});

document.getElementById('btn-salvar').addEventListener('click', () => {
  const nome = document.getElementById('med-nome').value.trim();
  const especialidade = document.getElementById('med-especialidade').value.trim();
  const email = document.getElementById('med-email').value.trim();
  const telefone = document.getElementById('med-telefone').value.trim();
  const msg = document.getElementById('msg-admin');

  if (!nome || !especialidade || !email || !telefone) {
    msg.textContent = 'Preencha todos os campos.';
    msg.className = 'msg erro';
    return;
  }

  const lista = getMedicos();
  const idExistente = document.getElementById('med-id').value;

  if (idExistente) {
    const idx = lista.findIndex(m => m.id === Number(idExistente));
    lista[idx] = { id: Number(idExistente), nome, especialidade, email, telefone };
  } else {
    lista.push({ id: Date.now(), nome, especialidade, email, telefone });
  }

  salvarMedicos(lista);
  msg.textContent = '✅ Médico salvo com sucesso!';
  msg.className = 'msg sucesso';
  setTimeout(() => {
    document.getElementById('form-medico').style.display = 'none';
    renderAdmin();
  }, 1200);
});

renderAdmin();
