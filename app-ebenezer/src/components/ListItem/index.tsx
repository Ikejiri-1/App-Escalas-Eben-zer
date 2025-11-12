import styles from "./listitem.module.css";

interface ListItemProps {
  children: React.ReactNode;
  key: string;
}

export const ListItem = ({ children, key }: ListItemProps) => {
  return (
    <li key={key} className={styles.item}>
      {children}
    </li>
  );
};
