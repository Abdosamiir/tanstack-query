import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../../../services/apis/posts.api";

const PostsPage = () => {
  const {
    data: payload,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });
  return (
    <>
      {/* isLoading */}
      {isLoading && <p>Loading...</p>}

      {/* data */}
      {payload?.map((post: PostApiResponse) => (
        <div
          key={post.id}
          className="bg-cyan-900 shadow-2xl border rounded-2xl mt-5 p-5"
        >
          <h2 className="text-2xl text-red-500">{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}

      {/* error */}
      {error && <p className="text-red-500">Error: {error.message}</p>}
    </>
  );
};

export default PostsPage;
