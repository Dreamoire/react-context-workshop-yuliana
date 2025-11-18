import { createContext, ReactNode, useContext, useState } from "react";

type ThemeState = {
    theme: string;
    setTheme: React.Dispatch<React.SetStateAction<string>>
}

const ThemeContext = createContext<ThemeState>({theme: 'light', setTheme: () => {}});

export default function ThemeProvider({children}: {children: ReactNode}) {
    const [theme, setTheme] = useState<string>('dark');

    return (
        <ThemeContext.Provider value={{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    return useContext(ThemeContext);
};
