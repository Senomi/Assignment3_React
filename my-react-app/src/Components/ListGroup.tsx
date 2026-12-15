import React, { useState } from "react";

interface ListGroupProps {
  heading: string;
  items: string[];
  onItemClick?: (item: string) => void;
}

const ListGroup: React.FC<ListGroupProps> = ({
  heading,
  items,
  onItemClick,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClick = (event: React.MouseEvent, index: number, item: string) => {
    setSelectedIndex(index);
    console.log(`City index: ${index}`, event);
    onItemClick?.(item);
  };

  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 ? (
        <p>No cities available.</p>
      ) : (
        <ul className="list-group">
          {items.map((item, index) => (
            <li
              key={item}
              className={
                selectedIndex === index
                  ? "list-group-item active"
                  : "list-group-item"
              }
              onClick={(e) => handleClick(e, index, item)}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default ListGroup;