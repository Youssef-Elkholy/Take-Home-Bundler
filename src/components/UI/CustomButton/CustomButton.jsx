import "./CustomButton.css";

export default function CustomButton({ children, className = "", onNextStep }) {
  return (
    <button onClick={onNextStep} className={`${className}`}>
      {children}
    </button>
  );
}
