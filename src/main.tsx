import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import router from './router.tsx'
import ThemeProvider from './contexts/ThemeContext.tsx'
import { PanierProvider } from './contexts/PanierContext.tsx'
import './index.css'

createRoot(document.getElementById("root") || document.body).render(
	<ThemeProvider>
		<PanierProvider>
		<RouterProvider router={router} />
		</PanierProvider>
	</ThemeProvider>
);
