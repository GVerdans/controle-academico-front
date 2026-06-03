import { useEffect, useState } from 'react';
import BackBtn from '../../components/BackButton/BackButton';
import CardSimple from '../../components/Cards/CardSimple';
import { ListaMinhasMateriasService } from '../../services/materiasService';
import EditarMateriaCard from '../../components/EditarMateriasCard/EditarMateriasCard';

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

  function handleMateriaUpdated(updatedMateria) {
    setMinhasMaterias((prevMaterias) =>
      prevMaterias.map((materia) =>
        materia.id_matricula === updatedMateria.id_matricula
          ? updatedMateria
          : materia,
      ),
    );
  }

  return (
    <>
      <div className="w-full flex flex-wrap justify-center gap-4 pt-10 px-4">
        {minhasMaterias.length === 0 ? (
          <p className="text-white text-lg">Nenhuma matéria encontrada</p>
        ) : (
          minhasMaterias.map((mat) => (
            <CardSimple
              key={mat.id_matricula ?? mat.id_materia}
              namecard={mat.nome}>
              <EditarMateriaCard materia={mat} onSave={handleMateriaUpdated} />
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
