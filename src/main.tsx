import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import router from './router.tsx'
import './index.css'
import ThemeProvider from './contexts/ThemeContext.tsx';

createRoot(document.getElementById("root") || document.body).render(
	<ThemeProvider>
		<RouterProvider router={router} />
	</ThemeProvider>
);
