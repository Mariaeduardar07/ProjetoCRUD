import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>AuraCooks</h1>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <a href="/" className={styles.navLink}>
              Home
            </a>
          </li>
          <li className={styles.navItem}>
            <a href="/sobre" className={styles.navLink}>
              Sobre
            </a>
          </li>
          <li className={styles.navItem}>
            <a href="/contato" className={styles.navLink}>
              Contato
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
