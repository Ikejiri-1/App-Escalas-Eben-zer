import logo from "../../assets/logo-ebenezer.png";
import styles from "./header.module.css";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <img
          className={styles.logo}
          src={logo}
          alt="logo da igreja presbiteriana ebenézer"
        />
      </div>
    </header>
  );
};
