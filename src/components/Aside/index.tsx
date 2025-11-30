import { List } from "../List";
import styles from "./aside.module.css";

const BUTTONS_ASIDE = [
  { label: "Início", path: "/" },
  { label: "Cifras", path: "/cifras" },
  { label: "Escalas", path: "/escalas" },
];
export const Aside = () => {
  return (
    <aside className={styles.aside}>
      <List className={styles.menu} buttons={BUTTONS_ASIDE} />
    </aside>
  );
};
