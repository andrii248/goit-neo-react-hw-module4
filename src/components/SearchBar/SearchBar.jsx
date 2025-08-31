import css from "./SearchBar.module.css";

export default function SearchBar({ handleSubmit }) {
  return (
    <header>
      <form onSubmit={handleSubmit}>
        <input
          className={css.inputValue}
          type="text"
          autoComplete="off"
          autoFocus
          name="search"
          placeholder="Search images and photos"
        />
        <button type="submit" className={css.submitBtn}>
          Search
        </button>
      </form>
    </header>
  );
}
