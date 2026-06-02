export default function CardSimple({ namecard, onClick }) {
  return (
    <>
      <div className="border border-emerald-900 rounded-xl mx-20 flex justify-center">
        <div
          className="flex justify-center items-center text-center bg-white w-auto h-20 m-5 px-3 cursor-pointer
            rounded hover:bg-slate-400 transition delay-100"
          key={namecard}
          onClick={onClick}>
          <p className="font-semibold">{namecard}</p>
        </div>
      </div>
    </>
  );
}
