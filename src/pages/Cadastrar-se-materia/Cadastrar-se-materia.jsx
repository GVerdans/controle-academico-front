import { useState, useEffect } from 'react';
import BackBtn from '../../components/BackButton/BackButton';
import SelectMaterias from '../../components/SelectMateria/SelectMateria';
import { ListAllMaterias } from '../../services/materiasService';
import { MatricularMateriaService } from '../../services/materiasService';
import { toast } from 'react-toastify';

export default function CadastrarSeMateria() {
  const [materias, setMaterias] = useState([]);
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      const data = await ListAllMaterias();
      setMaterias(data);
    }
    load();
  }, []);

  async function handleMatricula() {
    if (!selected) {
      toast.info('Selecione uma matéria');
      return;
    }

    try {
      setLoading(true);

      await toast.promise(MatricularMateriaService(selected), {
        pending: 'Matriculando...',
        success: 'Matriculado com sucesso!',
        error: 'Erro ao matricular!',
      });

      setSelected('');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-white mt-5 font-bold text-3xl border-b border-emerald-500">
          Cadastre-se em uma Matéria
        </h1>
      </div>

      <div className="flex flex-col items-center gap-4 m-5">
        <SelectMaterias
          materias={materias}
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        />

        <button
          onClick={handleMatricula}
          disabled={loading}
          className="bg-emerald-500 text-white px-4 py-2 rounded hover:bg-emerald-600 disabled:opacity-50">
          {loading ? 'Matriculando...' : 'Confirmar matrícula'}
        </button>
      </div>

      <div className="flex justify-center mt-5">
        <BackBtn />
      </div>
    </>
  );
}
