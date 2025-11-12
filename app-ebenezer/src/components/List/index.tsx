import { ListItem } from "../ListItem";

interface ListProps {
  buttons: string[];
  className?: string;
}

export const List = ({ buttons, className }: ListProps) => {
  return (
    <ul className={className}>
      {buttons.map((button, index) => (
        <>
          <ListItem key={index}>{button}</ListItem>
          <hr />
        </>
      ))}
    </ul>
  );
};
