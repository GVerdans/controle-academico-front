export default function CardSimple({ namecard, children, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`
        w-80
        bg-white
        rounded-xl
        shadow-md
        py-5
        transition-all duration-200
        hover:shadow-xl
        hover:-translate-y-1
        ${onClick ? 'cursor-pointer hover:bg-slate-50' : ''}
      `}>
      {namecard && (
        <h2 className="text-center text-lg font-bold text-slate-800">
          {namecard}
        </h2>
      )}

      {children}
    </div>
  );
}
