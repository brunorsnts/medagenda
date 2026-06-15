const ESPECIALIDADES = [
  'Cardiologista', 'Dermatologista', 'Ortopedista', 'Pediatra',
  'Neurologista', 'Oftalmologista', 'Psiquiatra', 'Endocrinologista',
  'Ginecologista', 'Clínico Geral'
];

function especialidadePorId(id) {
  return ESPECIALIDADES[(id - 1) % ESPECIALIDADES.length];
}

async function buscarMedicosAPI() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!res.ok) throw new Error('Erro ao buscar médicos');
  const usuarios = await res.json();
  return usuarios.map(u => ({
    id: u.id,
    nome: 'Dr. ' + u.name,
    especialidade: especialidadePorId(u.id),
    email: u.email,
    telefone: u.phone,
    cidade: u.address.city
  }));
}

async function buscarMedicoPorId(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) throw new Error('Médico não encontrado');
  const u = await res.json();
  return {
    id: u.id,
    nome: 'Dr. ' + u.name,
    especialidade: especialidadePorId(u.id),
    email: u.email,
    telefone: u.phone,
    cidade: u.address.city
  };
}
