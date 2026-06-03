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
      <div className="flex flex-wrap justify-center gap-1 pt-10">
        {materias.map((materia) => (
          <div
            key={materia.id_materia}
            className="flex flex-col justify-center items-center bg-white m-2 w-72
            rounded shadow-white shadow-md p-4">
            <h2 className="font-bold text-lg capitalize">{materia.nome}</h2>
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-center">
        <BackBtn />
      </div>
    </>
  );
}
