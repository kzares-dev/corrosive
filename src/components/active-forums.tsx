import { useGetForums } from "@/hooks/useGetForums";
import { ForumCardFromList } from "./forum-cards"
import { ScrollArea } from "./ui/scroll-area"
import ForumCardFromListSkelleton from "./skeletons/ForumCardFromListSkelleton";

export default function ActiveForums() {

    const { isLoading, data: forums } = useGetForums();

    if (isLoading || !forums) {
        return <ScrollArea className="h-[screen] h-fit bg-sidebar flex border-r flex-1 flex-col  p-5 max-w-[350px] border-slate-200">
            <div className="h-screen flex flex-col gap-4">
                {
                    isLoading && Array.from({ length: 10 }).map((_, key) => (
                        <ForumCardFromListSkelleton key={key} />
                    ))
                }
            </div>
        </ScrollArea >

    }

    return (
        <ScrollArea className="h-[screen] h-fit bg-sidebar flex border-r flex-1 p-5 max-w-[350px] border-slate-200">
            <div className="h-screen flex flex-col gap-4">
                {forums.map((forum, key) => {
                    return <ForumCardFromList
                    {...forum}
                    key={key} />
                })}
            </div>

        </ScrollArea>
    )
}
