import type { Forum } from "@/utils/types";
import { useQuery } from "@tanstack/react-query";

export const useGetForums = () => {
    return useQuery({
        queryKey: ['get-forums'],
        queryFn: (): Promise<Forum[]> => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve(forums);
                }, 2000);
            });
        },
        staleTime: Infinity,
        gcTime: 5 * 60 * 1000
    })
}

const forums: Forum[] = [
    {
        id: "1",
        title: "Technology Forum",
        description: "A space to discuss the latest trends in technology.",
        type: 'public',
        owner: { name: "Juan Pérez", email: "juan@example.com" },
        administrators: [
            { name: "Ana Gómez", email: "ana@example.com" },
            { name: "Luis Rodríguez", email: "luis@example.com" }
        ],
        messages: [
            { userId: "1", content: "What do you think about artificial intelligence?", createdAt: new Date() },
            { userId: "2", content: "It's definitely the future.", createdAt: new Date() }
        ],
        createdAt: new Date('2023-01-01T10:00:00Z'),
        updatedAt: new Date('2023-01-10T10:00:00Z'),
        topics: ["Technology", "Artificial Intelligence", "Programming"]
    },
    {
        id: "2",
        title: "Health Forum",
        description: "Discussions about health and wellness.",
        type: 'private',
        owner: { name: "María López", email: "maria@example.com" },
        administrators: [
            { name: "Carlos Martínez", email: "carlos@example.com" }
        ],
        messages: [
            { userId: "3", content: "Has anyone tried the keto diet?", createdAt: new Date() },
            { userId: "4", content: "Yes, it has worked very well for me.", createdAt: new Date() }
        ],
        createdAt: new Date('2023-02-01T10:00:00Z'),
        updatedAt: new Date('2023-02-05T10:00:00Z'),
        topics: ["Health", "Nutrition", "Exercise"]
    },
    {
        id: "3",
        title: "Travel Forum",
        description: "Share your travel experiences.",
        type: 'public',
        owner: { name: "Pedro Sánchez", email: "pedro@example.com" },
        administrators: [],
        messages: [],
        createdAt: new Date('2023-03-01T10:00:00Z'),
        updatedAt: new Date('2023-03-01T10:00:00Z'),
        topics: ["Travel", "Adventure", "Culture"]
    }
];
