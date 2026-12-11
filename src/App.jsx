import Header from "./components/Header.jsx";
import Projects from "./components/Projects.jsx";

export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Projects />
      </main>
      <footer className="site-footer">
        <p>trip.</p>
      </footer>
    </div>
  );
}
