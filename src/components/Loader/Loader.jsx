import { FadeLoader } from "react-spinners";
import css from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={css.loader}>
      <FadeLoader color="#ffffff" />
    </div>
  );
}
