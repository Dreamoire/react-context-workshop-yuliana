import { usePanier } from "../contexts/PanierContext"

function Basket() {
	const { panier, retirer, vider  } = usePanier()

	const total = panier.reduce((somme, article) => {
		return somme + article.prix * article.quantite
	}, 0)

	return (
		<section>
			<h2>Mon panier</h2>

			{panier.length === 0 ? (
				<p>Le panier est vide.</p>
			): (
				<>
					<ul>
						{panier.map((article) => (
							<li key={article.id}>
								{article.nom}  — {article.prix} €  × {article.quantite}
								<button type="button"
								onClick={() => retirer(article.id)}
							>
									supprimer du panier
								</button>
							</li>
						))}
					</ul>

					<p>Total : {total} €</p>
					<button type="button" onClick={vider}>
						vider le panier
					</button>
			</>
		)}
		</section>	
		
	)
}

export default Basket;