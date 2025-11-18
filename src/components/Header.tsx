import { useTheme } from "../contexts/ThemeContext";
import Nav from "./Nav";

function Header() {
	const { theme } = useTheme();

	return (
		<header className={theme}>
			<h1>dealsApp</h1>
			<Nav />
		</header>
	);
}

export default Header;