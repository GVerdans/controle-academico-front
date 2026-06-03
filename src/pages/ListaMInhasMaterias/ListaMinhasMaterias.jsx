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
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-white mt-5 font-bold text-3xl border-b border-emerald-500">
          Lista Minhas Materias !
        </h1>
        <div className="w-full flex flex-wrap justify-center gap-4 pt-10">
          {minhasMaterias.length === 0 ? (
            <p className="text-white">Nenhuma matéria encontrada</p>
          ) : (
            minhasMaterias.map((mat) => (
              <CardSimple key={mat.id_materia} namecard={mat.nome}>
                <p>{mat.nota_1}</p>
                <p>{mat.nota_2}</p>
                <p>{mat.media}</p>
                <p>{mat?.status}</p>
              </CardSimple>
            ))
          )}
        </div>
      </div>

      <div className="flex items-center justify-center mt-5">
        <BackBtn />
      </div>
    </>
  );
}
