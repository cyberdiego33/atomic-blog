import { useSearch } from "../ContextProviders";

const SearchPosts = function () {
  const { searchQuery, setSearchQuery } = useSearch();
  return (
    <input
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search posts..."
    />
  );
};

export default SearchPosts;
