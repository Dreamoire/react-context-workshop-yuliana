import { createContext } from "react";
import { useContext } from "react";
import { useState } from "react";
import type { ReactNode } from "react";

export type ArticlePanier = {
	id: number;
	nom: string;
	prix: number;
	quantite: number;
};

export type DonneesPanier = {
    panier: ArticlePanier[];
    ajouter: (article: Omit<ArticlePanier, "quantite">) => void;
    retirer: (id: number) => void;
    vider: () => void;
};

const PanierContext = createContext<DonneesPanier | undefined>(undefined);

type PropsPanierProvider = {
    children: ReactNode;
};

export function PanierProvider({ children }: PropsPanierProvider) {
    const [panier, setPanier] = useState<ArticlePanier[]>([]);

    const ajouter = (article: Omit<ArticlePanier, "quantite">) => {
        setPanier((ancienneListe) => {
            const existe = ancienneListe.find((item) => item.id === article.id);
            if (existe) {
                return ancienneListe.map((item) => {
                    if (item.id === article.id) {
                        return { ...item, quantite: item.quantite + 1 };
                    }
                    return item;
                });
            }
            return [ ...ancienneListe, { ...article, quantite: 1 }];
        });
    };
    const retirer = (id: number) => {
        setPanier((ancienneListe) => {
            return ancienneListe.filter((item) => item.id !== id);
        });
    };

    const vider = () => {
        setPanier([]);
    };

    return (
        <PanierContext.Provider value={{panier, ajouter, retirer, vider }}>
            {children}
        </PanierContext.Provider>
    );
}

export function usePanier() {
    const contexte = useContext(PanierContext);

    if (contexte === undefined) {
        throw new Error("usePanier doit être utilisé dans <PanierProvider>");
    }
    return contexte;
}

