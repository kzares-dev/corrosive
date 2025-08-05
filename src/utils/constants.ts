import {
    MessageSquareText,
    Users,
    Settings2,
    Send,
    LifeBuoy,
} from "lucide-react"


export const sidebarData = {
    user: {
        name: "User",
        email: "user@example.com",
        avatar: "/avatars/user.jpg",
    },
    navMain: [
        {
            title: "Forums",
            url: "#",
            icon: MessageSquareText,
            isActive: true,
            items: [
                {
                    title: "Joined",
                    url: "/forums/joined",
                },
                {
                    title: "Discover",
                    url: "/forums/discover",
                },
                {
                    title: "Saved Topics",
                    url: "/forums/topics/saved",
                },
                {
                    title: "Popular Topics",
                    url: "/forums/topics/popular",
                },
            ],
        },
        {
            title: "Direct Messages",
            url: "#",
            icon: Users,
            items: [
                {
                    title: "Inbox",
                    url: "#",
                },
                {
                    title: "Sent",
                    url: "#",
                },
                {
                    title: "Archived",
                    url: "#",
                },
            ],
        },

        {
            title: "Settings",
            url: "#",
            icon: Settings2,
            items: [
                {
                    title: "Profile",
                    url: "#",
                },
                {
                    title: "Notifications",
                    url: "#",
                },
                {
                    title: "Privacy",
                    url: "#",
                },
            ],
        },
    ],
    navSecondary: [
        {
            title: "Support",
            url: "#",
            icon: LifeBuoy,
        },
        {
            title: "Send Feedback",
            url: "#",
            icon: Send,
        },
    ],
}
