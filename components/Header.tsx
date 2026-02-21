import Link from "next/link";
import styles from "../styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>Mon Portfolio</h1>
      <nav>
        <Link href="/" className={styles.navLink}>
          Accueil
        </Link>
        <Link href="/about" className={styles.navLink}>
          À propos
        </Link>
        <Link href="/projects" className={styles.navLink}>
          Projets
        </Link>
        <Link href="/contact" className={styles.navLink}>
          Contact
        </Link>
      </nav>
    </header>
  );
}
