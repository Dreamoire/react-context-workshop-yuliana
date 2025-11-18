import { useTheme } from "../contexts/ThemeContext";

function Footer() {
	const { theme } = useTheme();

	return (
		<footer className={theme}>
			<p>@copyright 2024</p>
		</footer>
	);
}

export default Footer;