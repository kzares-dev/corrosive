import React from 'react';
import { Skeleton } from '../ui/skeleton';

const ForumCardFromListSkelleton = () => {
    return (
        <div className='flex flex-row gap-2 p-2' >
            <Skeleton className='h-9 w-9 rounded-full bg-gray-300 ' />
            <div className='flex flex-col gap-2 max-w-[200px]'>
                <Skeleton className='w-[100px] h-5 bg-gray-300' />
                <Skeleton className='w-[200px] h-3 bg-gray-300' />
            </div>
        </div>
    );
}

export default ForumCardFromListSkelleton;
