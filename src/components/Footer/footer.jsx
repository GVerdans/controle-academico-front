export default function Footer() {
  return (
    <>
      <footer className="h-10 w-full bg-gray-700 border-t-4 flex items-center justify-center">
        <div className=" items-center justify-center">
          <p className="text-sm text-gray-500">
            Desenvolvido por{' '}
            <a
              href="https://gverdans.github.io/portifolio-GVS/"
              target="_blank"
              className="hover:text-emerald-500">
              Gabriel Verdan
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
