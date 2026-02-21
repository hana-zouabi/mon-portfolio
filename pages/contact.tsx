import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Header />
      <main style={{ padding: "2rem" }}>
        <h2>Contactez-moi</h2>
        <form
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "400px",
          }}
        >
          <label>Nom:</label>
          <input type="text" name="name" style={{ marginBottom: "1rem" }} />
          <label>Email:</label>
          <input type="email" name="email" style={{ marginBottom: "1rem" }} />
          <label>Message:</label>
          <textarea
            name="message"
            rows={5}
            style={{ marginBottom: "1rem" }}
          ></textarea>
          <button type="submit">Envoyer</button>
        </form>
      </main>
      <Footer />
    </>
  );
}
