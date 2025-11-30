import { usePosts } from "../ContextProviders";

const Results = function () {
  const { posts } = usePosts();
  return <p>🚀 {posts.length} atomic posts found</p>;
};

export default Results;
