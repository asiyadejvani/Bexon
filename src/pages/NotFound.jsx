import ArrowBtn from "../components/ArrowBtn";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        background: "var(--dark)",
        padding: "20px",
      }}
    >
      <div>
        <h1 style={{ color: "var(--white)", fontSize: "clamp(80px, 15vw, 180px)" }}>404</h1>
        <p style={{ color: "var(--grey)", margin: "10px 0 30px", fontSize: "20px" }}>
          Oops! Page not found.
        </p>
        <ArrowBtn to="/">Back to Home</ArrowBtn>
      </div>
    </div>
  );
}

export default NotFound;
