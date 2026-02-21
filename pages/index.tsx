import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main style={{ padding: "2rem" }}>
        <h2>Bienvenue sur mon portfolio</h2>
        <p>Découvrez mes projets et compétences en développement web.</p>
      </main>
      <Footer />
    </>
  );
}
