let todosMedicos = [];

function renderMedicos(medicos) {
  const lista = document.getElementById('lista-medicos');
  if (medicos.length === 0) {
    lista.innerHTML = '<p class="vazio">Nenhum médico encontrado.</p>';
    return;
  }
  lista.innerHTML = medicos.map(m => `
    <div class="card-medico">
      <div class="avatar">👨‍⚕️</div>
      <h3>${m.nome}</h3>
      <p class="especialidade">${m.especialidade}</p>
      <p class="info-extra">📍 ${m.cidade}</p>
      <p class="info-extra">✉️ ${m.email}</p>
      <a href="detalhes.html?id=${m.id}" class="btn-primary" style="text-align:center;text-decoration:none;display:block">Ver detalhes</a>
    </div>
  `).join('');
}

function filtrar(termo) {
  const t = termo.toLowerCase();
  return todosMedicos.filter(m =>
    m.nome.toLowerCase().includes(t) ||
    m.especialidade.toLowerCase().includes(t)
  );
}

buscarMedicosAPI().then(medicos => {
  todosMedicos = medicos;
  renderMedicos(medicos);
}).catch(() => {
  document.getElementById('lista-medicos').innerHTML =
    '<p class="vazio">Erro ao carregar médicos. Verifique sua conexão.</p>';
});

document.getElementById('busca').addEventListener('input', e => {
  renderMedicos(filtrar(e.target.value));
});
