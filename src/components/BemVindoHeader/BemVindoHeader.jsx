export default function BemVindoHeader({ user }) {
  return (
    <>
      <div className="flex justify-center py-5">
        <h1 className="text-white font-bold text-3xl border-b border-emerald-500">
          Bem Vindo, {user}
        </h1>
      </div>
    </>
  );
}
