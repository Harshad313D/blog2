export default function Button({ bgColor, text }) {
  return (
    <button style={{ backgroundColor: bgColor, padding: "10px" }}>
      {text}
    </button>
  );
}
