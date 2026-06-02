export default function ModalComponent({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-5 rounded-lg min-w-80">
        {children}

        <button
          onClick={onClose}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-red-700">
          Fechar
        </button>
      </div>
    </div>
  );
}
