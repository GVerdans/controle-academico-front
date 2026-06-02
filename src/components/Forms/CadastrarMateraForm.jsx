import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { CreateMateria, ListAllMaterias } from '../../services/materiasService';

export default function CadastrarMateriaForm({ handleChange, dataForm }) {
  const [periodos, setPeriodos] = useState([]);

  useEffect(() => {
    async function carregaPeriodos() {
      const response = await ListAllMaterias();
      const lista = response.map((materia) => materia.periodo);
      const listaUnica = [...new Set(lista)].sort();

      setPeriodos(listaUnica);
    }

    carregaPeriodos();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!dataForm.id_periodo || !dataForm.nome) {
      toast.info('Os dados devem ser preenchidos!');
      return;
    }

    try {
      await toast.promise(CreateMateria(dataForm), {
        pending: 'Cadastrando...',
        success: 'Matéria cadastrada!',
        error: 'Erro ao cadastrar matéria!',
      });
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <form className="flex items-center gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col container border rounded p-3">
        <label htmlFor="id_periodo" className="font-bold">
          Selecione o Período da Matéria:
        </label>

        <select name="id_periodo" id="id_periodo" onChange={handleChange}>
          <option value="">Selecione um Período</option>

          {periodos.map((periodo, index) => (
            <option key={index} value={periodo}>
              {`${periodo}⁰ Período`}
            </option>
          ))}
        </select>
      </div>

      <div className="container border rounded p-3">
        <label htmlFor="nome" className="font-bold">
          Informe o Nome da Matéria:
        </label>

        <input
          type="text"
          name="nome"
          id="nome"
          onChange={handleChange}
          className="border-b focus:outline-0 px-2 mt-1 w-full"
        />
      </div>

      <button
        type="submit"
        className="rounded px-4 h-10 bg-indigo-500 text-white cursor-pointer hover:bg-indigo-700">
        Cadastrar
      </button>
    </form>
  );
}
