import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type Product from "../interfaces/product";

function Home() {
	const [products, setProducts] = useState<Product[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		fetch("https://dummyjson.com/products")
			.then((res) => res.json())
			.then(({ products }) => setProducts(products));
	}, []);

	return (
		<main>
			<button type="button" onClick={() => {}} onKeyUp={() => {}}>
				Dark
			</button>
			<button
				type="button"
				onClick={() => {}}
				onKeyUp={() => {}}
			>
				Light
			</button>
			{products.map((product: Product) => {
				return (
					<article
						key={product.id}
						className="dark"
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
							onClick={() => {}}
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
