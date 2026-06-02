import CadastrarMateria from '../../components/CadastrarMaterias/CadastrarMateria';

export default function CadastrarMateriaPage() {
  return (
    <>
      <section className="flex flex-col items-center justify-center gap-5">
        <h1 className="text-white mt-5 font-bold text-3xl border-b border-emerald-500">
          Cadastrar Matéria
        </h1>
        <CadastrarMateria />
      </section>
    </>
  );
}
