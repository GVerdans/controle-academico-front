export default function CardSimple({ namecard, onClick, children }) {
  return (
    <>
      <div className="rounded-xl flex justify-center">
        <div
          className="flex flex-col justify-center items-center text-center bg-white w-auto h-20 m-5 px-3 cursor-pointer
            rounded hover:bg-slate-400 transition delay-100"
          key={namecard}
          onClick={onClick}>
          <p className="font-semibold">{namecard}</p>
          {children}
        </div>
      </div>
    </>
  );
}
