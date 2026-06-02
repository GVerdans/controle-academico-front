import { Link } from 'react-router-dom';

export default function ListCards({ options }) {
  return (
    <>
      <div className="border border-emerald-900 rounded-xl mx-20 flex justify-center">
        {options.map((el) => (
          <Link
            className="flex justify-center items-center text-center bg-white w-auto h-20 m-5 px-3
            rounded hover:bg-slate-400 transition delay-100"
            key={el.name}
            to={el.path}>
            <p className="font-semibold">{el.name}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
