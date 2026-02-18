import { NavLink, Outlet } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// Create a client
const queryClient = new QueryClient();

const RootLayout = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <>
        <header>
          <nav>
            <menu className="flex gap-4 text-violet-500 font-bold">
              <li>
                <NavLink to={"/"}>Home</NavLink>
              </li>
              <li>
                <NavLink to={"/posts"}>Posts</NavLink>
              </li>
            </menu>
          </nav>
        </header>

        <main className="container w-[80%] mx-auto py-12">
          <Outlet />
        </main>
      </>

      {/* React query devtools */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};

export default RootLayout;
