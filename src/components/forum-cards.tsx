import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar"
import { Label } from "./ui/label"
import { ChevronRight } from "lucide-react"
import type { Forum } from "@/utils/types";

export const ForumCardFromList: React.FC<Forum> = ({
    title,
    description,
}) => {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex gap-3 flex-row items-center p-2">
                <Avatar className="bg-background rounded-full overflow-hidden flex items-center justify-center w-9 h-9">
                    <AvatarImage src="" />
                    <AvatarFallback className="text-slate-500">{title.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col ">
                    <Label className="text-lg">{title}</Label>
                    <Label className="text-sm max-w-[180px] truncate text-foreground/50">
                        {description}
                    </Label>
                </div>
                <div className="flex-1 flex justify-between">
                    <div />
                    <ChevronRight 
                    size={16} className="text-foreground/80" />
                </div>
            </div>
        </div>
    );
};
export const ForumCardFromDescription = () => {

}