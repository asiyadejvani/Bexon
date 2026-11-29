// <img> jaisa hi, lekin agar online photo load na ho to ek backup photo dikha deta hai
function Img({ src, alt = "", seed, ...rest }) {
  const handleError = (e) => {
    const fallback = `https://picsum.photos/seed/${seed || alt || "bexon"}/800/600`;
    if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
  };

  return <img src={src} alt={alt} loading="lazy" onError={handleError} {...rest} />;
}

export default Img;
