import { useEffect, useState } from 'react';
import BackBtn from '../../components/BackButton/BackButton';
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
        <div className="conteudo">
          {minhasMaterias.map((mat) => (
            <div className="bg-white text-white" key={mat.id_materia}>
              {mat.nome}
            </div>
          ))}
        </div>
      </div>

      <BackBtn />
    </>
  );
}
