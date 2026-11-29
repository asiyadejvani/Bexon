import { useState } from "react";
import { HiPlus, HiMinus } from "react-icons/hi";
import "./Accordion.css";

// FAQ ke sawal: ek waqt mein ek khula
function Accordion({ items, dark = false }) {
  const [open, setOpen] = useState(0);

  return (
    <div className={dark ? "accordion dark" : "accordion"}>
      {items.map((item, i) => (
        <div key={item.q} className={open === i ? "acc-item active" : "acc-item"}>
          <button
            className="acc-head"
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span>{item.q}</span>
            <span className="acc-icon">{open === i ? <HiMinus /> : <HiPlus />}</span>
          </button>
          <div className="acc-body">
            <div>
              <p>{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Accordion;
