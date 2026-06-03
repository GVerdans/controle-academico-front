import { useEffect, useState } from 'react';
import { ListAllMaterias } from '../../services/materiasService';
import BackBtn from '../BackButton/BackButton';

export default function ListaMaterias() {
  const [materias, setMaterias] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await ListAllMaterias();
        setMaterias(data);
      } catch (err) {
        console.error('Erro ao buscar dados', err);
      }
    }

    fetchData();
  }, []);

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 pt-10">
        <div className="flex flex-wrap justify-center gap-4">
          {materias.map((materia) => (
            <div
              key={materia.id_materia}
              className="
                w-72
                bg-white
                rounded-xl
                shadow-md
                p-5
                transition-all
                duration-200
                hover:shadow-xl
                hover:-translate-y-1
                cursor-default
              ">
              <h2 className="text-center font-semibold text-slate-800 text-lg capitalize">
                {materia.nome}
              </h2>

              <div className="mt-3 border-t pt-2"></div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <BackBtn />
        </div>
      </div>
    </>
  );
}
