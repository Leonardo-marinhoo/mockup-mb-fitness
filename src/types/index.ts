export interface Goal {
  id: string
  title: string
  description: string
  startValue: number
  targetValue: number
  currentValue: number
  unit: string
  direction: 'down' | 'up'
}

export interface Objective {
  id: string
  title: string
  description: string
  startDate: string
  endDate: string
  status: 'in_progress' | 'completed' | 'paused'
  goals: Goal[]
}

export interface Measurement {
  date: string
  weight: number
  bodyFat: number
  muscleMass: number
  waist: number
  chest: number
  hip: number
  arm: number
  thigh: number
}

export interface Exercise {
  id: string
  name: string
  sets: number
  reps: string
  weight: string
  rest: string
  notes?: string
  category: 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core' | 'cardio'
}

export interface WorkoutSheet {
  id: string
  label: string
  type: string
  days: string[]
  exercises: Exercise[]
  startDate: string
  endDate: string
  active: boolean
}

export interface Aluno {
  id: string
  name: string
  avatar: string
  age: number
  height: number
  email: string
  phone: string
  plan: 'basic' | 'premium' | 'vip'
  status: 'active' | 'inactive' | 'suspended'
  startDate: string
  lastActivity: string
  objective: Objective
  measurements: Measurement[]
  workouts: WorkoutSheet[]
}

export interface ScheduleEntry {
  id: string
  alunoId: string
  alunoName: string
  alunoAvatar: string
  date: string
  time: string
  duration: number
  location: string
  address: string
  type: 'presencial' | 'online'
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled'
}

export interface Comment {
  id: string
  authorName: string
  authorAvatar: string
  content: string
  createdAt: string
}

export interface FeedPost {
  id: string
  authorId: string
  authorName: string
  authorAvatar: string
  content: string
  image?: string
  likes: number
  liked: boolean
  comments: Comment[]
  createdAt: string
  tags: string[]
}

export interface Message {
  id: string
  fromId: string
  content: string
  createdAt: string
}

export interface Conversation {
  id: string
  participantId: string
  participantName: string
  participantAvatar: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  messages: Message[]
}

export interface MealItem {
  name: string
  quantity: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface Meal {
  id: string
  name: string
  time: string
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  items: MealItem[]
}

export interface MealPlan {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  meals: Meal[]
}

export interface FinancialRecord {
  month: string
  revenue: number
  expenses: number
  received: number
  pending: number
}

export interface Friend {
  id: string
  name: string
  avatar: string
  isFriend: boolean
  hasRequest?: boolean
}
