import logo from "../../assets/logo-ebenezer.png";
import styles from "./header.module.css";

const TAGS_HEADER = ["Botão", "Botão", "Botão", "Botão", "Botão"];
export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <img
          className={styles.logo}
          src={logo}
          alt="logo da igreja presbiteriana ebenézer"
        />
        <div>
          <ul className={styles.menu}>
            {TAGS_HEADER.map((tag, index) => (
              <li key={index}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};
