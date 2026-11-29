import { Link } from "react-router-dom";
import { GoArrowUpRight } from "react-icons/go";

// Bexon wala button: text + gol arrow, hover par arrow slide hota hai
function ArrowBtn({ to, href, children, variant = "", onClick }) {
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn-icon">
        <GoArrowUpRight />
        <GoArrowUpRight />
      </span>
    </>
  );

  const cls = `btn ${variant}`;

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href || "#"} className={cls} onClick={onClick}>
      {inner}
    </a>
  );
}

export default ArrowBtn;
