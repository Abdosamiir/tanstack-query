# Learning React Query

React Query is a powerful library for managing server state in React applications. It simplifies data fetching, caching, synchronization, and updating.

## Key Concepts

- **Query**: Fetches data from an API and caches it.
- **Mutation**: Used for creating, updating, or deleting data.
- **Query Client**: Manages queries and mutations globally.
- **Devtools**: Helps debug and visualize query states.

## Basic Setup

1. Install React Query:

   ```bash
   npm install @tanstack/react-query
   npm install @tanstack/react-query-devtools
   ```

2. Wrap your app with `QueryClientProvider`:

   ```tsx
   import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
   import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

   const queryClient = new QueryClient();

   <QueryClientProvider client={queryClient}>
     <App />
     <ReactQueryDevtools initialIsOpen={false} />
   </QueryClientProvider>;
   ```

## Fetching Data Example

```tsx
import { useQuery } from "@tanstack/react-query";

const fetchPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
};

function Posts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {data.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

## Mutations Example

```tsx
import { useMutation, useQueryClient } from "@tanstack/react-query";

const addPost = async (newPost) => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(newPost),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });
  return res.json();
};

function AddPost() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: addPost,
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"]);
    },
  });

  // ...form logic
}
```

## Tips

- Use `queryKey` to uniquely identify queries.
- Use `invalidateQueries` to refetch data after mutations.
- Use Devtools for debugging.

## Resources

- [React Query Docs](https://tanstack.com/query/latest)
- [React Query GitHub](https://github.com/TanStack/query)
