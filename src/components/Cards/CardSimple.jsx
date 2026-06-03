export default function CardSimple({ namecard, children }) {
  return (
    <div
      className="
        w-80
        bg-white
        rounded-xl
        shadow-md
        p-5
        transition-all
        duration-200
        hover:shadow-xl
        hover:-translate-y-1
      ">
      <h2 className="text-center text-lg font-bold text-slate-800">
        {namecard}
      </h2>

      {children}
    </div>
  );
}
