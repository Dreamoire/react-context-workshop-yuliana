import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type Product from "../types/product";
import { useTheme } from "../contexts/ThemeContext";
import { usePanier } from "../contexts/PanierContext";
import Basket from "../components/Basket";


function Home() {
	const [products, setProducts] = useState<Product[]>([]);
	const navigate = useNavigate();

	const { theme, setTheme } = useTheme();
	const { ajouter } = usePanier();
	
	useEffect(() => {
		fetch("https://dummyjson.com/products")
			.then((res) => res.json())
			.then(({ products }) => setProducts(products));
	}, []);

	return (
		<main>
			<button type="button" onClick={() => {setTheme('dark')}} onKeyUp={() => {}}>
				Dark
			</button>
			<button type="button" onClick={() => {setTheme('light')}} onKeyUp={() => {}}>
				Light
			</button>

				<Basket />
			{products.map((product: Product) => {
				return (
					<article
						key={product.id}
						className={theme}
					>
						<p>{product.title}</p>
						<p>{product.price}</p>
						<button 
							type="button"
							onClick={() => navigate(`/products/${product.id}`)}
							onKeyUp={() => navigate(`/products/${product.id}`)}
						>
							Voir plus
						</button>
						<button
							type="button"
							onClick={() => {
								ajouter({
									id: product.id,
									nom: product.title,
									prix: product.price,
								});
							}}
							onKeyUp={() => {}}
						>
							Ajouter au panier
						</button>
					</article>
				);
			})}		
		</main>
	);
}

export default Home;
