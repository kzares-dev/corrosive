export interface Forum {
    id: string,
    title: string,
    description: string,
    type: 'public' | 'private',
    owner: any,
    administrators: any[],
    messages: any[],
    createdAt: Date,
    updatedAt: Date,
    topics: string[]
}

export interface SignUpUserData {
    username: string,
    password: string,
    email: string
}
export interface LoginUserData {
    password: string,
    email: string
}


export interface UserType {
    username: string,
    email: string,
    id: string,
    avatarUrl?: string,
}

export interface ForumType {
    
}