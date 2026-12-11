export default function Header() {
  return (
    <header className="site-header">
      <p className="eyebrow">Portfolio</p>
      <h1>Tripp</h1>
      <p className="lede">
        Personal projects, starting with Habit — a daily habit tracker with a
        dashboard, schedule, and habits.
      </p>
      <nav className="site-nav" aria-label="Page">
        <a href="#projects">Projects</a>
      </nav>
    </header>
  );
}
