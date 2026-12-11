import NavBackground from "./NavBackground";

export default function NavBar() {
  return (
    <nav>
      <div className="relative">
        <NavBackground />
      </div>

      <div className="absolute top-9 right-25 flex gap-4">
        <span className="activeNavNum">1</span>
        <span className="navNum">2</span>
        <span className="navNum">3</span>
        <span className="navNum">4</span>
      </div>
    </nav>
  );
}
