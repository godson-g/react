import { useState } from "react";
import styles from'./ListGroup.module.css'

function ListGroup() {
  let items = ["London", "Tokyo", "San francisco", "USA", "Greenland"];
  const[selectedIndex,setSelectedIndex]=useState(-1);


  return (
    <>
      <h1>List</h1>
      {items.length === 0 && <p>No items found</p>}
      <ul className={styles.ListGroup1}>
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={()=>setSelectedIndex(index)}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
