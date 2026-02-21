import Header from "../components/Header";
import Footer from "../components/Footer";
import Image from "next/image";

export default function Projects() {
  return (
    <>
      <Header />
      <main style={{ padding: "2rem" }}>
        <h2>Mes projets</h2>
        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          <div>
            <Image
              src="/images/projet1.jpg"
              alt="Projet 1"
              width={300}
              height={200}
            />
            <h3>Projet 1</h3>
            <p>Description du projet 1.</p>
          </div>
          <div>
            <Image
              src="/images/projet2.jpg"
              alt="Projet 2"
              width={300}
              height={200}
            />
            <h3>Projet 2</h3>
            <p>Description du projet 2.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
