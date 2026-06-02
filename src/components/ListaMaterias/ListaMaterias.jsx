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

  const matAgrupadas = materias.reduce((ac, materia) => {
    const periodo = materia.periodo;

    if (!ac[periodo]) {
      ac[periodo] = [];
    }
    ac[periodo].push(materia);

    return ac;
  }, {});

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-5">
        {Object.entries(matAgrupadas).map(([periodo, materiasPeriodo]) => (
          <div
            key={periodo}
            className="flex flex-col justify-center items-center bg-white m-5 w-100
            rounded shadow-white shadow-md">
            <h1 className="font-bold text-xl m-2">{`${periodo}º Período`}</h1>
            <hr className="border w-full" />
            {materiasPeriodo.map((materia) => (
              <p
                key={materia.materia_id}
                className="my-2 capitalize font-medium">
                {materia.nome}
              </p>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-center">
        <BackBtn />
      </div>
    </>
  );
}
