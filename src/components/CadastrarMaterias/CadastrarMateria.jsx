import { useState } from 'react';
import BackBtn from '../BackButton/BackButton';
import ModalComponent from '../Modal/Modal';
import CardSimple from '../Cards/CardSimple';
import CadastrarMateriaForm from '../Forms/CadastrarMateraForm';

export default function CadastrarMateria() {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState({
    id_periodo: '',
    nome: '',
  });

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <>
      <CardSimple
        namecard={'Cadastrar Materia'}
        onClick={() => setIsOpen(true)}
      />

      <ModalComponent isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <CadastrarMateriaForm dataForm={data} handleChange={handleChange} />
      </ModalComponent>
      <BackBtn />
    </>
  );
}
