export default function SelectMaterias({ materias, value, onChange }) {
  return (
    <select
      name="cadastro"
      value={value}
      onChange={onChange}
      className="w-1/2 appearance-none rounded-md bg-white/5 py-1.5 pr-8 pl-3 text-white outline-1 outline-white/10 focus:outline-emerald-500">
      <option value="">Selecione uma matéria</option>

      {materias.map((materia) => (
        <option key={materia.id_materia} value={materia.id_materia}>
          {materia.nome}
        </option>
      ))}
    </select>
  );
}
