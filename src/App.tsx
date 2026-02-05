import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider, createRouter } from "@tanstack/react-router";

// Noto'g'ri: import { routeTree } from "./routes/__route";
// To'g'ri:
import { routeTree } from "./routeTree.gen";
// App.tsx

const queryClient = new QueryClient();
const router = createRouter({ routeTree });

export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={router} />
			<ReactQueryDevtools initialIsOpen={false} />
		</QueryClientProvider>
	);
}
