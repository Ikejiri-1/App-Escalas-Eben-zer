import { ListItem } from "../ListItem";

interface ListProps {
  buttons: string[];
  className?: string;
}

export const List = ({ buttons, className }: ListProps) => {
  return (
    <ul className={className}>
      {buttons.map((button) => (
        <>
          <ListItem key={button}>{button}</ListItem>
          <hr />
        </>
      ))}
    </ul>
  );
};
