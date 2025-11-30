import { createContext, useContext, useMemo, useState } from "react";
import { faker } from "@faker-js/faker";

// 1) Create a new context
const PostContext = createContext(undefined);
const SearchContext = createContext(undefined);

function createRandomPost() {
  return {
    title: `${faker.hacker.adjective()} ${faker.hacker.noun()}`,
    body: faker.hacker.phrase(),
  };
}

const PostProvider = function ({ children }) {
  const [posts, setPosts] = useState(() =>
    Array.from({ length: 30 }, () => createRandomPost())
  );
  const [searchQuery, setSearchQuery] = useState("");

  // Derived state. These are the posts that will actually be displayed
  const searchedPosts =
    searchQuery.length > 0
      ? posts.filter((post) =>
          `${post.title} ${post.body}`
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        )
      : posts;

  function handleAddPost(post) {
    setPosts((posts) => [post, ...posts]);
  }

  function handleClearPosts() {
    setPosts([]);
  }

  const value = useMemo(() => {
    return {
      posts: searchedPosts,
      onAddPost: handleAddPost,
      onClearPosts: handleClearPosts,
      createRandomPost,
    };
  }, [searchedPosts]);
  return (
    <PostContext.Provider value={value}>
      <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
        {children}
      </SearchContext.Provider>
    </PostContext.Provider>
  );
};

export const usePosts = function () {
  const context = useContext(PostContext);

  if (context === undefined)
    throw new Error("PostContext was used outside of the post provider");

  return context;
};

export const useSearch = function () {
  const searchContext = useContext(SearchContext);

  if (searchContext === undefined)
    throw new Error("SearchContext was used outside of the post provider");

  return searchContext;
};

export default PostProvider;
