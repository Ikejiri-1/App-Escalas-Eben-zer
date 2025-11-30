import { Link } from "react-router-dom";
import { ListItem } from "../ListItem";

interface ListProps {
  buttons: { label: string; path: string }[];
  className?: string;
}

export const List = ({ buttons, className }: ListProps) => {
  return (
    <ul className={className}>
      {buttons.map((button, index) => (
        <>
          <ListItem key={index}>
            <Link to={button.path}>{button.label}</Link>
          </ListItem>
          <hr />
        </>
      ))}
    </ul>
  );
};
