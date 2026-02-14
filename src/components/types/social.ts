export interface SocialUser {
  id: string
  name: string
  username: string
  avatar: string
  verified?: boolean
}

export interface Comment {
  id: string
  userId: string
  user: SocialUser
  content: string
  createdAt: string
  likes: number
  liked?: boolean
  replies?: Comment[]
}

export interface Post {
  id: string
  userId: string
  user: SocialUser
  content: string
  images?: string[]
  createdAt: string
  likes: number
  comments: Comment[]
  shares: number
  liked?: boolean
  shared?: boolean
}

export interface PostFormData {
  content: string
  images?: File[]
}
