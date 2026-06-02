import { useNavigate } from 'react-router-dom';

export default function BackBtn() {
  const navigate = useNavigate();
  return (
    <>
      <button
        onClick={() => navigate(-1)}
        className="cursor-pointer px-2 text-white mx-5 my-2 rounded font-semibold hover:text-pink-700 transition delay-150">
        Voltar
      </button>
    </>
  );
}
