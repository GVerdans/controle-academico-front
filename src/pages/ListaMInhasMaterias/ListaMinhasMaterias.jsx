import { useEffect, useState } from 'react';
import BackBtn from '../../components/BackButton/BackButton';
import CardSimple from '../../components/Cards/CardSimple';
import { ListaMinhasMateriasService } from '../../services/materiasService';

export default function ListaMinhasMaterias() {
  const [minhasMaterias, setMinhasMaterias] = useState([]);
  useEffect(() => {
    async function load() {
      try {
        const data = await ListaMinhasMateriasService();
        setMinhasMaterias(data);
      } catch (err) {
        console.log(err);
      }
    }

    load();
  }, []);

  return (
    <>
      <div className="w-full flex flex-wrap justify-center gap-4 pt-10 px-4">
        {minhasMaterias.length === 0 ? (
          <p className="text-white text-lg">Nenhuma matéria encontrada</p>
        ) : (
          minhasMaterias.map((mat) => (
            <CardSimple key={mat.id_materia} namecard={mat.nome}>
              <div className="mt-3 border-t pt-3 w-full p-3">
                <div className="flex justify-between">
                  <span className="font-medium">N1</span>
                  <span>{mat.nota_1 ?? '-'}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-medium">N2</span>
                  <span>{mat.nota_2 ?? '-'}</span>
                </div>

                <div className="flex justify-between border-t mt-2 pt-2">
                  <span className="font-bold">Média</span>
                  <span className="font-bold">{mat.media ?? '-'}</span>
                </div>

                <div className="mt-3 text-center">
                  <span
                    className={`
                px-3 py-1 rounded-full text-sm font-semibold
                ${
                  mat.status === 'Aprovado'
                    ? 'bg-green-100 text-green-700'
                    : mat.status === 'Reprovado'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                }
              `}>
                    {mat.status ?? 'Em andamento'}
                  </span>
                </div>
              </div>
            </CardSimple>
          ))
        )}
      </div>

      <div className="flex items-center justify-center mt-5">
        <BackBtn />
      </div>
    </>
  );
}
