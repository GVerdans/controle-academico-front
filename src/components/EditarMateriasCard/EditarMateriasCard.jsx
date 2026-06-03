import { useState } from 'react';
import { toast } from 'react-toastify';
import { AtualizarMateriaService } from '../../services/materiasService';

export default function EditarMateriaCard({ materia, onSave }) {
  const [nota1, setNota1] = useState(materia.nota_1 ?? '');
  const [nota2, setNota2] = useState(materia.nota_2 ?? '');
  const [loading, setLoading] = useState(false);

  async function handleUpdate() {
    setLoading(true);

    try {
      await toast.promise(
        AtualizarMateriaService(materia.id_matricula, nota1, nota2),
        {
          pending: 'Atualizando...',
          success: 'Notas atualizadas!',
          error: 'Erro ao atualizar',
        },
      );

      const updatedNota1 = Number(nota1);
      const updatedNota2 = Number(nota2);
      const updatedMedia = ((updatedNota1 || 0) + (updatedNota2 || 0)) / 2;
      const updatedStatus = updatedMedia >= 6 ? 'Aprovado' : 'Reprovado';

      if (onSave) {
        onSave({
          ...materia,
          nota_1: nota1,
          nota_2: nota2,
          media: updatedMedia.toFixed(1),
          status: updatedStatus,
        });
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span className="font-medium">N1 atual:</span>
          <span>{materia.nota_1 ?? '-'}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span className="font-medium">N2 atual:</span>
          <span>{materia.nota_2 ?? '-'}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span className="font-medium">Média:</span>
          <span>{materia.media ?? '-'}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span className="font-medium">Status:</span>
          <span
            className={`rounded-full px-2 py-1 text-xs font-semibold ${
              materia.status === 'Aprovado'
                ? 'bg-emerald-100 text-emerald-800'
                : materia.status === 'Reprovado'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-yellow-100 text-yellow-800'
            }`}>
            {materia.status ?? 'Em andamento'}
          </span>
        </div>
      </div>

      <input
        type="number"
        step="0.1"
        placeholder="Nova Nota 1"
        value={nota1}
        onChange={(e) => setNota1(e.target.value)}
        className="border p-2 rounded"
      />

      <input
        type="number"
        step="0.1"
        placeholder="Nova Nota 2"
        value={nota2}
        onChange={(e) => setNota2(e.target.value)}
        className="border p-2 rounded"
      />

      <button
        onClick={handleUpdate}
        disabled={loading}
        className={`rounded px-4 py-2 text-white ${
          loading ? 'bg-gray-400' : 'bg-indigo-500 hover:bg-indigo-700'
        }`}>
        {loading ? 'Salvando...' : 'Atualizar notas'}
      </button>
    </div>
  );
}
