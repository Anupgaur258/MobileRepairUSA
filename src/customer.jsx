import { createRoot } from "react-dom/client";
import { Portal } from "./Portal.jsx";
import { useShop } from "./shop.js";
import "./customer.css";

export function Account() {
  const store = useShop();
  return (
    <>
      <Portal store={store} />
      {store.notice && (
        <button role="status" className="toast" onClick={() => store.say("")}>
          {store.notice} ×
        </button>
      )}
    </>
  );
}
createRoot(document.getElementById("account")).render(<Account />);
