import AnimatedTabsReactTailwind from "./components/AnimatedTabsReactTailwind";
import Home from "./pages/Home";
import TutorialsLayout from "./pages/layouts/TutorialLayout";

export interface AppRoute {
    path: string;
    name: string;
    element: React.ComponentType;
    children?: AppRoute[];
    title?: string;
}

export const appRoutes: AppRoute[] = [
    {
        path: '/',
        name: 'Home',
        element: Home,
        title: 'Home',
    },
    {
        path: "/tutorials",
        name: "Tutorials",
        element: TutorialsLayout,
        children: [
            {
                path: "animated-tabs-react-tailwind",
                name: "Animated Tabs React Tailwind",
                element: AnimatedTabsReactTailwind,
                title: "Animated Tabs with React, Tailwind, and Framer Motion",
            },
        ],
    },
]