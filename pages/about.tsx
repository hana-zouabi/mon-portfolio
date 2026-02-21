import Header from "../components/Header";
import Footer from "../components/Footer";
import Image from "next/image";

export default function About() {
  return (
    <>
      <Header />
      <main style={{ padding: "2rem" }}>
        <h2>À propos de moi</h2>
        <Image src="/images/profil.jpg" alt="Profil" width={200} height={200} />
        <p>Je suis développeur web passionné par Next.js et React.</p>
      </main>
      <Footer />
    </>
  );
}
