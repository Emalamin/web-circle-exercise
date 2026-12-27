import styles from “./SearchField.module.css”;

const SearchField = ({ searchTerm, setSearchTerm }) => {
return (
<input
placeholder=“Filter dishes…”
type=“text”
value={searchTerm}
onChange={(event) => setSearchTerm(event.target.value)}
/>
);
};

export default SearchField;
