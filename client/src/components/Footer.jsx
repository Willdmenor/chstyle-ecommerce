export default function Footer() {
  return (
    <footer className="border-t bg-neutral-50 py-8 mt-auto">
      <div className="container text-center text-sm text-neutral-500">
        <p className="font-semibold text-neutral-700">CH STYLE</p>
        <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}