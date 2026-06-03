import { Link } from 'react-router-dom';

export default function ListCards({ options }) {
  return (
    <div
      className="
        flex flex-wrap
        justify-center
        items-center
        gap-4
        p-6
      ">
      {options.map((el) => (
        <Link
          key={el.name}
          to={el.path}
          className="
            min-w-56
            h-24
            px-10
            flex
            items-center
            justify-center
            rounded-xl
            bg-white
            shadow-md
            font-semibold
            text-slate-800
            transition-all
            duration-200
            hover:bg-emerald-500
            hover:text-white
            hover:scale-105
            hover:shadow-lg
          ">
          {el.name}
        </Link>
      ))}
    </div>
  );
}
