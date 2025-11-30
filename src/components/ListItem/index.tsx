import styles from "./listitem.module.css";

interface ListItemProps {
  children: React.ReactNode;
}

export const ListItem = ({ children }: ListItemProps) => {
  return <li className={styles.item}>{children}</li>;
};
