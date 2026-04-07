import { Vaso } from "vaso";
import "./glass.css";

export default function Glass({ children, className = "" }) {
  return (
    <Vaso
      className={className}
      px={20}
      py={20}
      radius={20}
      depth={1.2}
      blur={0.4}
    >
      <div className="glass-inner">{children}</div>
    </Vaso>
  );
}
