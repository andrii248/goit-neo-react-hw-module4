import css from "./LoadMoreBtn.module.css";

export default function LoadMoreBtn({ handleLoadMoreBtn }) {
  return (
    <>
      <button className={css.loadMoreBtn} onClick={handleLoadMoreBtn}>
        Load more
      </button>
    </>
  );
}
