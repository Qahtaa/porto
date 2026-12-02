export default function Footer({ name }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {name}. Semua hak dilindungi.</span>
        <a href="/admin">Admin</a>
      </div>
    </footer>
  );
}
