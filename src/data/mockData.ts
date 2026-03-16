import type { Aluno, ScheduleEntry, FeedPost, Conversation, MealPlan, FinancialRecord, Friend } from '../types'

export const PERSONAL_INFO = {
  id: 'p1',
  name: 'Matheus Brigagão',
  nickname: 'MB',
  avatar: 'https://i.pravatar.cc/80?img=51',
  cref: 'CREF 123456-G/SP',
  specializations: ['Musculação', 'Funcional', 'Emagrecimento', 'Hipertrofia'],
  phone: '(11) 99999-8888',
  email: 'matheus@mbfitness.com.br',
}

export const ALL_ALUNOS: Aluno[] = [
  {
    id: 'a1',
    name: 'Lucas Ramos',
    avatar: 'https://i.pravatar.cc/80?img=11',
    age: 25,
    height: 178,
    email: 'lucas.ramos@email.com',
    phone: '(11) 98765-4321',
    plan: 'premium',
    status: 'active',
    startDate: '2025-10-01',
    lastActivity: '2026-03-14',
    objective: {
      id: 'o1',
      title: 'Recomposição Corporal - Ciclo 1',
      description: 'Reduzir gordura corporal e aumentar massa muscular de forma simultânea',
      startDate: '2025-10-01',
      endDate: '2026-04-01',
      status: 'in_progress',
      goals: [
        { id: 'g1', title: 'Reduzir BF%', description: 'Sair de 28% para 15% de gordura corporal', startValue: 28, targetValue: 15, currentValue: 17.5, unit: '%', direction: 'down' },
        { id: 'g2', title: 'Supino 100kg', description: 'Chegar a 100kg no supino reto com barra', startValue: 60, targetValue: 100, currentValue: 80, unit: 'kg', direction: 'up' },
        { id: 'g3', title: 'Peso 78kg', description: 'Atingir peso corporal saudável', startValue: 92, targetValue: 78, currentValue: 81, unit: 'kg', direction: 'down' },
        { id: 'g4', title: 'Presença 90%', description: 'Consistência mínima nos treinos', startValue: 0, targetValue: 90, currentValue: 87, unit: '%', direction: 'up' },
      ],
    },
    measurements: [
      { date: '2025-10-01', weight: 92, bodyFat: 28, muscleMass: 62, waist: 98, chest: 105, hip: 105, arm: 36, thigh: 62 },
      { date: '2025-11-01', weight: 89, bodyFat: 25.5, muscleMass: 62.5, waist: 95, chest: 104, hip: 103, arm: 36.5, thigh: 61 },
      { date: '2025-12-01', weight: 87, bodyFat: 23, muscleMass: 63, waist: 92, chest: 104, hip: 101, arm: 37, thigh: 60 },
      { date: '2026-01-01', weight: 85, bodyFat: 21, muscleMass: 64, waist: 89, chest: 103, hip: 99, arm: 37.5, thigh: 59 },
      { date: '2026-02-01', weight: 83, bodyFat: 19, muscleMass: 65, waist: 87, chest: 102, hip: 97, arm: 38, thigh: 58 },
      { date: '2026-03-01', weight: 81, bodyFat: 17.5, muscleMass: 65.5, waist: 85, chest: 103, hip: 96, arm: 38.5, thigh: 57 },
    ],
    workouts: [
      {
        id: 'w1', label: 'Treino A', type: 'Peito + Tríceps', days: ['Segunda', 'Quinta'],
        startDate: '2026-01-01', endDate: '2026-04-01', active: true,
        exercises: [
          { id: 'e1', name: 'Supino Reto com Barra', sets: 4, reps: '8-10', weight: '80kg', rest: '90s', category: 'chest' },
          { id: 'e2', name: 'Crucifixo com Halteres', sets: 3, reps: '12-15', weight: '16kg', rest: '60s', category: 'chest' },
          { id: 'e3', name: 'Supino Inclinado', sets: 3, reps: '10-12', weight: '65kg', rest: '75s', category: 'chest' },
          { id: 'e4', name: 'Crossover na Polia', sets: 3, reps: '15', weight: '20kg', rest: '60s', category: 'chest' },
          { id: 'e5', name: 'Tríceps Pulley', sets: 4, reps: '12', weight: '35kg', rest: '60s', category: 'arms' },
          { id: 'e6', name: 'Tríceps Corda', sets: 3, reps: '15', weight: '22kg', rest: '45s', category: 'arms' },
          { id: 'e7', name: 'Mergulho entre Bancos', sets: 3, reps: 'até falha', weight: 'corporal', rest: '60s', category: 'arms' },
        ],
      },
      {
        id: 'w2', label: 'Treino B', type: 'Costas + Bíceps', days: ['Terça', 'Sexta'],
        startDate: '2026-01-01', endDate: '2026-04-01', active: true,
        exercises: [
          { id: 'e8', name: 'Remada Curvada', sets: 4, reps: '8-10', weight: '70kg', rest: '90s', category: 'back' },
          { id: 'e9', name: 'Puxada Frontal', sets: 4, reps: '10-12', weight: '55kg', rest: '75s', category: 'back' },
          { id: 'e10', name: 'Remada Unilateral', sets: 3, reps: '12', weight: '28kg', rest: '60s', category: 'back', notes: 'Foco na contração escapular' },
          { id: 'e11', name: 'Pulldown Reto', sets: 3, reps: '12-15', weight: '45kg', rest: '60s', category: 'back' },
          { id: 'e12', name: 'Rosca Direta', sets: 4, reps: '10', weight: '35kg', rest: '60s', category: 'arms' },
          { id: 'e13', name: 'Rosca Scott', sets: 3, reps: '12', weight: '20kg', rest: '60s', category: 'arms' },
          { id: 'e14', name: 'Rosca Martelo', sets: 3, reps: '12', weight: '16kg', rest: '45s', category: 'arms' },
        ],
      },
      {
        id: 'w3', label: 'Treino C', type: 'Pernas + Ombros', days: ['Quarta', 'Sábado'],
        startDate: '2026-01-01', endDate: '2026-04-01', active: true,
        exercises: [
          { id: 'e15', name: 'Agachamento Livre', sets: 4, reps: '8-10', weight: '80kg', rest: '120s', category: 'legs' },
          { id: 'e16', name: 'Leg Press 45°', sets: 4, reps: '12-15', weight: '180kg', rest: '90s', category: 'legs' },
          { id: 'e17', name: 'Cadeira Extensora', sets: 3, reps: '15', weight: '65kg', rest: '60s', category: 'legs' },
          { id: 'e18', name: 'Mesa Flexora', sets: 3, reps: '12', weight: '50kg', rest: '60s', category: 'legs' },
          { id: 'e19', name: 'Gêmeos em Pé', sets: 4, reps: '20', weight: '100kg', rest: '45s', category: 'legs' },
          { id: 'e20', name: 'Desenvolvimento com Barra', sets: 4, reps: '10', weight: '45kg', rest: '75s', category: 'shoulders' },
          { id: 'e21', name: 'Elevação Lateral', sets: 3, reps: '15', weight: '10kg', rest: '45s', category: 'shoulders' },
          { id: 'e22', name: 'Elevação Frontal', sets: 3, reps: '12', weight: '10kg', rest: '45s', category: 'shoulders' },
        ],
      },
    ],
  },
  {
    id: 'a2', name: 'Ana Costa', avatar: 'https://i.pravatar.cc/80?img=47', age: 32, height: 165,
    email: 'ana.costa@email.com', phone: '(11) 97654-3210', plan: 'vip', status: 'active',
    startDate: '2025-06-01', lastActivity: '2026-03-14',
    objective: { id: 'o2', title: 'Hipertrofia Funcional', description: 'Ganho de massa muscular com foco estético', startDate: '2026-01-01', endDate: '2026-07-01', status: 'in_progress',
      goals: [
        { id: 'g5', title: 'Ganhar 3kg de MM', description: 'Hipertrofia consistente', startValue: 45, targetValue: 48, currentValue: 46.5, unit: 'kg', direction: 'up' },
        { id: 'g6', title: 'Agachamento 80kg', description: 'Força funcional', startValue: 50, targetValue: 80, currentValue: 70, unit: 'kg', direction: 'up' },
      ] },
    measurements: [
      { date: '2026-01-01', weight: 60, bodyFat: 22, muscleMass: 45, waist: 72, chest: 88, hip: 96, arm: 28, thigh: 52 },
      { date: '2026-03-01', weight: 61.5, bodyFat: 20, muscleMass: 46.5, waist: 70, chest: 89, hip: 95, arm: 29, thigh: 53 },
    ],
    workouts: [],
  },
  {
    id: 'a3', name: 'Carlos Souza', avatar: 'https://i.pravatar.cc/80?img=15', age: 41, height: 174,
    email: 'carlos.souza@email.com', phone: '(11) 96543-2109', plan: 'basic', status: 'active',
    startDate: '2025-03-01', lastActivity: '2026-03-13',
    objective: { id: 'o3', title: 'Condicionamento Cardio', description: 'Melhora do condicionamento aeróbico e saúde cardiovascular', startDate: '2026-01-01', endDate: '2026-06-01', status: 'in_progress',
      goals: [
        { id: 'g7', title: 'Correr 5km', description: 'Resistência cardiovascular', startValue: 0, targetValue: 5, currentValue: 3.5, unit: 'km', direction: 'up' },
        { id: 'g8', title: 'BF abaixo de 20%', description: 'Composição ideal', startValue: 28, targetValue: 20, currentValue: 23, unit: '%', direction: 'down' },
      ] },
    measurements: [
      { date: '2026-01-01', weight: 88, bodyFat: 28, muscleMass: 58, waist: 95, chest: 100, hip: 102, arm: 34, thigh: 58 },
      { date: '2026-03-01', weight: 85, bodyFat: 23, muscleMass: 59, waist: 91, chest: 99, hip: 100, arm: 34.5, thigh: 57 },
    ],
    workouts: [],
  },
  {
    id: 'a4', name: 'Mariana Lima', avatar: 'https://i.pravatar.cc/80?img=44', age: 28, height: 163,
    email: 'mariana.lima@email.com', phone: '(11) 95432-1098', plan: 'premium', status: 'active',
    startDate: '2025-08-01', lastActivity: '2026-03-15',
    objective: { id: 'o4', title: 'Emagrecimento Rápido', description: 'Deficit calórico com preservação muscular', startDate: '2026-01-01', endDate: '2026-05-01', status: 'in_progress',
      goals: [
        { id: 'g9', title: 'Perder 10kg', description: 'Emagrecimento saudável', startValue: 78, targetValue: 68, currentValue: 72, unit: 'kg', direction: 'down' },
        { id: 'g10', title: 'BF abaixo de 25%', description: 'Redução de gordura', startValue: 35, targetValue: 25, currentValue: 29, unit: '%', direction: 'down' },
      ] },
    measurements: [
      { date: '2026-01-01', weight: 78, bodyFat: 35, muscleMass: 46, waist: 82, chest: 95, hip: 105, arm: 30, thigh: 60 },
      { date: '2026-03-01', weight: 72, bodyFat: 29, muscleMass: 47, waist: 78, chest: 93, hip: 101, arm: 30.5, thigh: 58 },
    ],
    workouts: [],
  },
  {
    id: 'a5', name: 'Felipe Santos', avatar: 'https://i.pravatar.cc/80?img=60', age: 22, height: 182,
    email: 'felipe.santos@email.com', phone: '(11) 94321-0987', plan: 'vip', status: 'active',
    startDate: '2025-01-15', lastActivity: '2026-03-14',
    objective: { id: 'o5', title: 'Hipertrofia Máxima', description: 'Ganho de massa muscular com foco em força', startDate: '2026-01-01', endDate: '2026-09-01', status: 'in_progress',
      goals: [
        { id: 'g11', title: 'Peso 90kg', description: 'Bulk limpo', startValue: 78, targetValue: 90, currentValue: 83, unit: 'kg', direction: 'up' },
        { id: 'g12', title: 'Supino 120kg', description: 'Força máxima', startValue: 80, targetValue: 120, currentValue: 100, unit: 'kg', direction: 'up' },
      ] },
    measurements: [
      { date: '2026-01-01', weight: 78, bodyFat: 14, muscleMass: 65, waist: 80, chest: 98, hip: 95, arm: 38, thigh: 60 },
      { date: '2026-03-01', weight: 83, bodyFat: 15, muscleMass: 68, waist: 81, chest: 101, hip: 96, arm: 40, thigh: 62 },
    ],
    workouts: [],
  },
  {
    id: 'a6', name: 'Isabela Torres', avatar: 'https://i.pravatar.cc/80?img=41', age: 35, height: 168,
    email: 'isabela.torres@email.com', phone: '(11) 93210-9876', plan: 'premium', status: 'active',
    startDate: '2025-09-01', lastActivity: '2026-03-13',
    objective: { id: 'o6', title: 'Reabilitação + Condicionamento', description: 'Recuperação de lesão no joelho com ganho de condicionamento', startDate: '2025-09-01', endDate: '2026-06-01', status: 'in_progress',
      goals: [
        { id: 'g13', title: 'Elasticidade total', description: 'ROM completo do joelho', startValue: 0, targetValue: 100, currentValue: 75, unit: '%', direction: 'up' },
        { id: 'g14', title: 'Squat sem dor', description: 'Movimento funcional', startValue: 0, targetValue: 1, currentValue: 1, unit: 'atingido', direction: 'up' },
      ] },
    measurements: [
      { date: '2026-01-01', weight: 65, bodyFat: 26, muscleMass: 45, waist: 74, chest: 90, hip: 98, arm: 28, thigh: 54 },
      { date: '2026-03-01', weight: 64, bodyFat: 24, muscleMass: 46, waist: 73, chest: 89, hip: 97, arm: 28.5, thigh: 54 },
    ],
    workouts: [],
  },
  {
    id: 'a7', name: 'Rafael Oliveira', avatar: 'https://i.pravatar.cc/80?img=68', age: 29, height: 176,
    email: 'rafael.oliveira@email.com', phone: '(11) 92109-8765', plan: 'basic', status: 'active',
    startDate: '2025-11-01', lastActivity: '2026-03-12',
    objective: { id: 'o7', title: 'Performance Esportiva', description: 'Melhorar performance para futebol amador', startDate: '2025-11-01', endDate: '2026-05-01', status: 'in_progress',
      goals: [
        { id: 'g15', title: 'Velocidade 30m', description: 'Sprint mais rápido', startValue: 4.8, targetValue: 4.2, currentValue: 4.5, unit: 's', direction: 'down' },
        { id: 'g16', title: 'Salto 60cm', description: 'Potência de salto vertical', startValue: 45, targetValue: 60, currentValue: 53, unit: 'cm', direction: 'up' },
      ] },
    measurements: [
      { date: '2026-01-01', weight: 76, bodyFat: 16, muscleMass: 60, waist: 80, chest: 95, hip: 94, arm: 34, thigh: 58 },
      { date: '2026-03-01', weight: 75, bodyFat: 14.5, muscleMass: 61, waist: 79, chest: 96, hip: 93, arm: 34.5, thigh: 59 },
    ],
    workouts: [],
  },
  {
    id: 'a8', name: 'Juliana Marques', avatar: 'https://i.pravatar.cc/80?img=56', age: 27, height: 162,
    email: 'juliana.marques@email.com', phone: '(11) 91098-7654', plan: 'premium', status: 'active',
    startDate: '2025-07-01', lastActivity: '2026-03-15',
    objective: { id: 'o8', title: 'Definição e Tônus', description: 'Estética com saúde, definição muscular e bem-estar', startDate: '2026-01-01', endDate: '2026-06-01', status: 'in_progress',
      goals: [
        { id: 'g17', title: 'BF 18%', description: 'Definição muscular', startValue: 28, targetValue: 18, currentValue: 22, unit: '%', direction: 'down' },
        { id: 'g18', title: 'Cintura 70cm', description: 'Circunferência abdominal ideal', startValue: 82, targetValue: 70, currentValue: 76, unit: 'cm', direction: 'down' },
      ] },
    measurements: [
      { date: '2026-01-01', weight: 62, bodyFat: 28, muscleMass: 42, waist: 82, chest: 86, hip: 95, arm: 26, thigh: 52 },
      { date: '2026-03-01', weight: 60, bodyFat: 22, muscleMass: 43.5, waist: 76, chest: 84, hip: 93, arm: 26.5, thigh: 51 },
    ],
    workouts: [],
  },
  {
    id: 'a9', name: 'Bruno Mendes', avatar: 'https://i.pravatar.cc/80?img=59', age: 38, height: 180,
    email: 'bruno.mendes@email.com', phone: '(11) 90987-6543', plan: 'basic', status: 'inactive',
    startDate: '2024-10-01', lastActivity: '2026-02-20',
    objective: { id: 'o9', title: 'Saúde Geral', description: 'Controle de peso e melhora do condicionamento geral', startDate: '2024-10-01', endDate: '2026-04-01', status: 'paused',
      goals: [
        { id: 'g19', title: 'Manter peso estável', description: 'Saúde metabólica', startValue: 95, targetValue: 88, currentValue: 90, unit: 'kg', direction: 'down' },
      ] },
    measurements: [
      { date: '2026-02-01', weight: 90, bodyFat: 27, muscleMass: 61, waist: 96, chest: 102, hip: 103, arm: 35, thigh: 60 },
    ],
    workouts: [],
  },
  {
    id: 'a10', name: 'Camila Ferreira', avatar: 'https://i.pravatar.cc/80?img=38', age: 31, height: 160,
    email: 'camila.ferreira@email.com', phone: '(11) 89876-5432', plan: 'premium', status: 'active',
    startDate: '2025-12-01', lastActivity: '2026-03-14',
    objective: { id: 'o10', title: 'Recuperação Pós-Parto', description: 'Recuperação com foco em diástase e fortalecimento do core', startDate: '2025-12-01', endDate: '2026-07-01', status: 'in_progress',
      goals: [
        { id: 'g20', title: 'Recuperar core', description: 'Fechar diástase', startValue: 0, targetValue: 100, currentValue: 55, unit: '%', direction: 'up' },
        { id: 'g21', title: 'Perder 8kg', description: 'Emagrecimento pós-parto', startValue: 74, targetValue: 66, currentValue: 70, unit: 'kg', direction: 'down' },
      ] },
    measurements: [
      { date: '2025-12-01', weight: 74, bodyFat: 32, muscleMass: 46, waist: 85, chest: 96, hip: 106, arm: 29, thigh: 58 },
      { date: '2026-03-01', weight: 70, bodyFat: 28, muscleMass: 47, waist: 80, chest: 93, hip: 103, arm: 29.5, thigh: 57 },
    ],
    workouts: [],
  },
]

export const LOGGED_IN_ALUNO = ALL_ALUNOS[0]

export const TODAY_SCHEDULE: ScheduleEntry[] = [
  { id: 's1', alunoId: 'a1', alunoName: 'Lucas Ramos', alunoAvatar: 'https://i.pravatar.cc/80?img=11', date: '2026-03-15', time: '07:00', duration: 60, location: 'Black Academy', address: 'Av. Paulista, 1000 - Bela Vista, SP', type: 'presencial', status: 'confirmed' },
  { id: 's2', alunoId: 'a2', alunoName: 'Ana Costa', alunoAvatar: 'https://i.pravatar.cc/80?img=47', date: '2026-03-15', time: '09:00', duration: 60, location: 'Black Academy', address: 'Av. Paulista, 1000 - Bela Vista, SP', type: 'presencial', status: 'confirmed' },
  { id: 's3', alunoId: 'a4', alunoName: 'Mariana Lima', alunoAvatar: 'https://i.pravatar.cc/80?img=44', date: '2026-03-15', time: '17:00', duration: 60, location: 'Smart Fit Morumbi', address: 'Av. das Nações Unidas, 5401 - Morumbi, SP', type: 'presencial', status: 'confirmed' },
  { id: 's4', alunoId: 'a8', alunoName: 'Juliana Marques', alunoAvatar: 'https://i.pravatar.cc/80?img=56', date: '2026-03-15', time: '19:00', duration: 60, location: 'Online - Zoom', address: 'meet.zoom.us/mb-fitness-jul', type: 'online', status: 'confirmed' },
]

export const MONTHLY_SCHEDULE: ScheduleEntry[] = [
  ...TODAY_SCHEDULE,
  { id: 's5', alunoId: 'a5', alunoName: 'Felipe Santos', alunoAvatar: 'https://i.pravatar.cc/80?img=60', date: '2026-03-16', time: '08:00', duration: 60, location: 'Black Academy', address: 'Av. Paulista, 1000', type: 'presencial', status: 'confirmed' },
  { id: 's6', alunoId: 'a3', alunoName: 'Carlos Souza', alunoAvatar: 'https://i.pravatar.cc/80?img=15', date: '2026-03-16', time: '18:00', duration: 60, location: 'Academia Plus', address: 'Rua Augusta, 500, SP', type: 'presencial', status: 'confirmed' },
  { id: 's7', alunoId: 'a7', alunoName: 'Rafael Oliveira', alunoAvatar: 'https://i.pravatar.cc/80?img=68', date: '2026-03-17', time: '07:00', duration: 60, location: 'Smart Fit Morumbi', address: 'Av. das Nações Unidas, 5401', type: 'presencial', status: 'confirmed' },
  { id: 's8', alunoId: 'a6', alunoName: 'Isabela Torres', alunoAvatar: 'https://i.pravatar.cc/80?img=41', date: '2026-03-17', time: '10:00', duration: 60, location: 'Black Academy', address: 'Av. Paulista, 1000', type: 'presencial', status: 'pending' },
  { id: 's9', alunoId: 'a10', alunoName: 'Camila Ferreira', alunoAvatar: 'https://i.pravatar.cc/80?img=38', date: '2026-03-18', time: '09:00', duration: 60, location: 'Online - Zoom', address: 'meet.zoom.us/mb-fitness-cam', type: 'online', status: 'confirmed' },
  { id: 's10', alunoId: 'a1', alunoName: 'Lucas Ramos', alunoAvatar: 'https://i.pravatar.cc/80?img=11', date: '2026-03-18', time: '07:00', duration: 60, location: 'Black Academy', address: 'Av. Paulista, 1000', type: 'presencial', status: 'confirmed' },
  { id: 's11', alunoId: 'a2', alunoName: 'Ana Costa', alunoAvatar: 'https://i.pravatar.cc/80?img=47', date: '2026-03-19', time: '09:00', duration: 60, location: 'Black Academy', address: 'Av. Paulista, 1000', type: 'presencial', status: 'confirmed' },
  { id: 's12', alunoId: 'a5', alunoName: 'Felipe Santos', alunoAvatar: 'https://i.pravatar.cc/80?img=60', date: '2026-03-19', time: '18:00', duration: 60, location: 'Smart Fit Morumbi', address: 'Av. das Nações Unidas, 5401', type: 'presencial', status: 'confirmed' },
]

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'p1', authorId: 'a5', authorName: 'Felipe Santos', authorAvatar: 'https://i.pravatar.cc/80?img=60',
    content: 'Novo PR no supino! 💪 100kg pela primeira vez na vida! Obrigado @MBFitness pela programação incrível. Sem isso eu não teria chegado lá em tão pouco tempo. #PRDay #Hipertrofia #MBFitness',
    image: 'https://picsum.photos/seed/bench100/600/400', likes: 56, liked: false,
    comments: [
      { id: 'c1', authorName: 'Matheus MB', authorAvatar: 'https://i.pravatar.cc/80?img=51', content: '🔥 Trabalho pago! Segue o protocolo que chegamos nos 120kg!', createdAt: '2026-03-14T16:45:00' },
      { id: 'c2', authorName: 'Lucas Ramos', authorAvatar: 'https://i.pravatar.cc/80?img=11', content: 'Demais mano! Você vai longe 💪', createdAt: '2026-03-14T17:00:00' },
      { id: 'c3', authorName: 'Ana Costa', authorAvatar: 'https://i.pravatar.cc/80?img=47', content: 'Arrasa!! 🏆', createdAt: '2026-03-14T18:20:00' },
    ],
    createdAt: '2026-03-14T16:30:00', tags: ['PR', 'Hipertrofia', 'MBFitness'],
  },
  {
    id: 'p2', authorId: 'a1', authorName: 'Lucas Ramos', authorAvatar: 'https://i.pravatar.cc/80?img=11',
    content: 'Antes e depois de 5 meses de dedicação total com @MBFitness. -11kg e -10.5% de gordura. Nunca pensei que seria possível! A metodologia do Matheus é diferente de tudo que já fiz. 🙏 #Transformação #RecomposiçãoCorporal',
    image: 'https://picsum.photos/seed/transform11/600/400', likes: 92, liked: true,
    comments: [
      { id: 'c4', authorName: 'Matheus MB', authorAvatar: 'https://i.pravatar.cc/80?img=51', content: 'Resultado de muito empenho seu! O trabalho foi seu Lucas 💪 Orgulho!', createdAt: '2026-03-13T10:15:00' },
      { id: 'c5', authorName: 'Mariana Lima', authorAvatar: 'https://i.pravatar.cc/80?img=44', content: 'Que inspiração!! Me dá esperança! 🌟', createdAt: '2026-03-13T11:00:00' },
      { id: 'c6', authorName: 'Camila Ferreira', authorAvatar: 'https://i.pravatar.cc/80?img=38', content: 'Simplesmente incrível! Parabéns!', createdAt: '2026-03-13T12:30:00' },
    ],
    createdAt: '2026-03-13T09:00:00', tags: ['Transformação', 'Antes e Depois'],
  },
  {
    id: 'p3', authorId: 'a4', authorName: 'Mariana Lima', authorAvatar: 'https://i.pravatar.cc/80?img=44',
    content: 'Prep da semana pronto! 🥗 Frango cozido, batata-doce e brócolis para 5 dias. Quem disse que dieta tem que ser ruim não conhece o plano do MB Fitness! #MealPrep #Dieta #MBFitness',
    image: 'https://picsum.photos/seed/mealprep88/600/400', likes: 41, liked: false,
    comments: [
      { id: 'c7', authorName: 'Juliana Marques', authorAvatar: 'https://i.pravatar.cc/80?img=56', content: 'Que organizado! Me inspira demais!', createdAt: '2026-03-13T15:00:00' },
      { id: 'c8', authorName: 'Ana Costa', authorAvatar: 'https://i.pravatar.cc/80?img=47', content: 'Me passa a receita! 😋', createdAt: '2026-03-13T15:30:00' },
    ],
    createdAt: '2026-03-13T14:30:00', tags: ['MealPrep', 'Dieta'],
  },
  {
    id: 'p4', authorId: 'a8', authorName: 'Juliana Marques', authorAvatar: 'https://i.pravatar.cc/80?img=56',
    content: '5h30 da manhã e já na corrida! 🏃‍♀️ Quem disse que não tem disposição antes das 6h não acordou com o sol todinho. Cada passo é um passo em direção ao objetivo! #Corrida #MorningRun #Disciplina',
    image: 'https://picsum.photos/seed/running77/600/400', likes: 27, liked: false,
    comments: [
      { id: 'c9', authorName: 'Felipe Santos', authorAvatar: 'https://i.pravatar.cc/80?img=60', content: 'Guerreira!! 🏆', createdAt: '2026-03-12T07:00:00' },
      { id: 'c10', authorName: 'Ana Costa', authorAvatar: 'https://i.pravatar.cc/80?img=47', content: 'Eu precisava ver isso agora! Vai motivar meu treino hoje!', createdAt: '2026-03-12T07:15:00' },
    ],
    createdAt: '2026-03-12T05:35:00', tags: ['Corrida', 'MorningRun'],
  },
  {
    id: 'p5', authorId: 'a2', authorName: 'Ana Costa', authorAvatar: 'https://i.pravatar.cc/80?img=47',
    content: 'Dia de pernas e sobrevivi! 😅 Agachamento 70kg nas costas pela primeira vez. Me sinto uma atleta! 9 meses de MB Fitness e a evolução é absurda. #DiadePernas #Agachamento #Evolução',
    image: 'https://picsum.photos/seed/squat44/600/400', likes: 48, liked: false,
    comments: [
      { id: 'c11', authorName: 'Matheus MB', authorAvatar: 'https://i.pravatar.cc/80?img=51', content: 'Tá só no começo! 80kg tá vindo 💪', createdAt: '2026-03-12T20:00:00' },
      { id: 'c12', authorName: 'Lucas Ramos', authorAvatar: 'https://i.pravatar.cc/80?img=11', content: 'Vamo que vamo Ana!! 🔥', createdAt: '2026-03-12T20:30:00' },
    ],
    createdAt: '2026-03-12T19:30:00', tags: ['Pernas', 'Agachamento'],
  },
]

export const CONVERSATIONS: Conversation[] = [
  {
    id: 'conv1', participantId: 'a1', participantName: 'Lucas Ramos', participantAvatar: 'https://i.pravatar.cc/80?img=11',
    lastMessage: 'Matheus, amanhã treino A né? 07h confirmado!', lastMessageTime: '2026-03-14T20:30:00', unreadCount: 1,
    messages: [
      { id: 'm1', fromId: 'a1', content: 'Oi Matheus! Tudo bem?', createdAt: '2026-03-14T19:00:00' },
      { id: 'm2', fromId: 'p1', content: 'Oi Lucas! Tudo ótimo! E você?', createdAt: '2026-03-14T19:05:00' },
      { id: 'm3', fromId: 'a1', content: 'Bem demais! Terminei o treino C hoje. Consegui 6 de 8 reps no agachamento com 80kg 🔥', createdAt: '2026-03-14T19:10:00' },
      { id: 'm4', fromId: 'p1', content: 'Muito bom Lucas! Semana que vem tentamos 82.5kg. Continue nesse ritmo!', createdAt: '2026-03-14T19:15:00' },
      { id: 'm5', fromId: 'a1', content: 'Matheus, amanhã treino A né? 07h confirmado!', createdAt: '2026-03-14T20:30:00' },
    ],
  },
  {
    id: 'conv2', participantId: 'a4', participantName: 'Mariana Lima', participantAvatar: 'https://i.pravatar.cc/80?img=44',
    lastMessage: 'Que ótimo! Vou manter o protocolo 💪', lastMessageTime: '2026-03-14T18:00:00', unreadCount: 0,
    messages: [
      { id: 'm6', fromId: 'p1', content: 'Mariana, sua medição hoje foi excelente! -6kg em 2 meses. Você está arrasando!', createdAt: '2026-03-14T17:30:00' },
      { id: 'm7', fromId: 'a4', content: 'Que ótimo! Vou manter o protocolo 💪', createdAt: '2026-03-14T18:00:00' },
    ],
  },
  {
    id: 'conv3', participantId: 'a2', participantName: 'Ana Costa', participantAvatar: 'https://i.pravatar.cc/80?img=47',
    lastMessage: 'Sim! Às 9h na Black. Pode contar 💪', lastMessageTime: '2026-03-14T16:20:00', unreadCount: 0,
    messages: [
      { id: 'm8', fromId: 'a2', content: 'Matheus, amanhã às 9h fica bom pra você?', createdAt: '2026-03-14T15:00:00' },
      { id: 'm9', fromId: 'p1', content: 'Sim! Às 9h na Black. Pode contar 💪', createdAt: '2026-03-14T16:20:00' },
    ],
  },
  {
    id: 'conv4', participantId: 'a5', participantName: 'Felipe Santos', participantAvatar: 'https://i.pravatar.cc/80?img=60',
    lastMessage: 'Mandei foto do PR no feed! Valeuuu 🏆', lastMessageTime: '2026-03-14T16:35:00', unreadCount: 2,
    messages: [
      { id: 'm10', fromId: 'a5', content: 'MATHEUS!! 100kg no supino hoje!!!! 🔥🔥🔥', createdAt: '2026-03-14T15:30:00' },
      { id: 'm11', fromId: 'p1', content: 'ISSO!!! Sabia que você chegaria lá! Muito orgulho!', createdAt: '2026-03-14T15:45:00' },
      { id: 'm12', fromId: 'a5', content: 'Mandei foto do PR no feed! Valeuuu 🏆', createdAt: '2026-03-14T16:35:00' },
    ],
  },
]

export const MEAL_PLAN: MealPlan = {
  id: 'mp1',
  name: 'Protocolo Recomposição - Lucas Ramos',
  calories: 2800,
  protein: 210,
  carbs: 280,
  fat: 85,
  meals: [
    {
      id: 'meal1', name: 'Café da Manhã', time: '07:00', totalCalories: 480, totalProtein: 52, totalCarbs: 48, totalFat: 16,
      items: [
        { name: 'Omelete de claras', quantity: '4 ovos (2 inteiros + 2 claras)', calories: 180, protein: 22, carbs: 2, fat: 10 },
        { name: 'Aveia em flocos', quantity: '50g', calories: 190, protein: 7, carbs: 34, fat: 4 },
        { name: 'Banana', quantity: '1 unidade média', calories: 90, protein: 1, carbs: 23, fat: 0 },
        { name: 'Whey Protein', quantity: '25g', calories: 100, protein: 20, carbs: 2, fat: 2 },
        { name: 'Café preto', quantity: '1 xícara sem açúcar', calories: 5, protein: 0, carbs: 0, fat: 0 },
      ],
    },
    {
      id: 'meal2', name: 'Lanche da Manhã', time: '10:00', totalCalories: 280, totalProtein: 32, totalCarbs: 22, totalFat: 8,
      items: [
        { name: 'Whey Protein', quantity: '1 scoop (30g)', calories: 120, protein: 24, carbs: 3, fat: 2 },
        { name: 'Maçã', quantity: '1 unidade', calories: 80, protein: 0, carbs: 21, fat: 0 },
        { name: 'Castanha do Pará', quantity: '3 unidades', calories: 90, protein: 2, carbs: 1, fat: 9 },
      ],
    },
    {
      id: 'meal3', name: 'Almoço', time: '13:00', totalCalories: 680, totalProtein: 58, totalCarbs: 82, totalFat: 16,
      items: [
        { name: 'Peito de frango grelhado', quantity: '200g', calories: 260, protein: 48, carbs: 0, fat: 6 },
        { name: 'Arroz integral', quantity: '120g cozido', calories: 160, protein: 4, carbs: 34, fat: 1 },
        { name: 'Feijão carioca', quantity: '80g cozido', calories: 130, protein: 8, carbs: 22, fat: 1 },
        { name: 'Mix de legumes', quantity: '150g', calories: 50, protein: 3, carbs: 8, fat: 0 },
        { name: 'Azeite extra virgem', quantity: '1 colher de sopa', calories: 90, protein: 0, carbs: 0, fat: 10 },
      ],
    },
    {
      id: 'meal4', name: 'Pré-Treino', time: '16:30', totalCalories: 380, totalProtein: 32, totalCarbs: 52, totalFat: 4,
      items: [
        { name: 'Batata-doce cozida', quantity: '200g', calories: 180, protein: 3, carbs: 42, fat: 0 },
        { name: 'Filé de frango', quantity: '130g', calories: 168, protein: 31, carbs: 0, fat: 4 },
        { name: 'Azeite', quantity: '1 colher de chá', calories: 40, protein: 0, carbs: 0, fat: 4 },
      ],
    },
    {
      id: 'meal5', name: 'Pós-Treino', time: '19:30', totalCalories: 350, totalProtein: 42, totalCarbs: 38, totalFat: 3,
      items: [
        { name: 'Whey Protein Isolado', quantity: '40g', calories: 150, protein: 36, carbs: 2, fat: 1 },
        { name: 'Banana grande', quantity: '1 unidade', calories: 110, protein: 1, carbs: 28, fat: 0 },
        { name: 'Dextrose', quantity: '20g', calories: 80, protein: 0, carbs: 20, fat: 0 },
      ],
    },
    {
      id: 'meal6', name: 'Jantar', time: '21:00', totalCalories: 480, totalProtein: 45, totalCarbs: 28, totalFat: 22,
      items: [
        { name: 'Salmão grelhado', quantity: '180g', calories: 310, protein: 38, carbs: 0, fat: 18 },
        { name: 'Quinoa', quantity: '80g cozida', calories: 105, protein: 4, carbs: 18, fat: 2 },
        { name: 'Aspargos e abobrinha', quantity: '200g', calories: 50, protein: 3, carbs: 8, fat: 0 },
        { name: 'Azeite', quantity: '1 colher de chá', calories: 40, protein: 0, carbs: 0, fat: 4 },
      ],
    },
  ],
}

export const FINANCIAL_DATA: FinancialRecord[] = [
  { month: 'Out/25', revenue: 7200, expenses: 1500, received: 6600, pending: 600 },
  { month: 'Nov/25', revenue: 7500, expenses: 1600, received: 7500, pending: 0 },
  { month: 'Dez/25', revenue: 8100, expenses: 1800, received: 7500, pending: 600 },
  { month: 'Jan/26', revenue: 8400, expenses: 1700, received: 7800, pending: 600 },
  { month: 'Fev/26', revenue: 8700, expenses: 1900, received: 8100, pending: 600 },
  { month: 'Mar/26', revenue: 9220, expenses: 2000, received: 8540, pending: 680 },
]

export const STUDENT_PAYMENT_STATUS = [
  { id: 'a1', name: 'Lucas Ramos', avatar: 'https://i.pravatar.cc/80?img=11', plan: 'Premium', value: 950, status: 'paid', dueDate: '2026-03-05' },
  { id: 'a2', name: 'Ana Costa', avatar: 'https://i.pravatar.cc/80?img=47', plan: 'VIP', value: 1350, status: 'paid', dueDate: '2026-03-05' },
  { id: 'a3', name: 'Carlos Souza', avatar: 'https://i.pravatar.cc/80?img=15', plan: 'Basic', value: 680, status: 'paid', dueDate: '2026-03-10' },
  { id: 'a4', name: 'Mariana Lima', avatar: 'https://i.pravatar.cc/80?img=44', plan: 'Premium', value: 950, status: 'paid', dueDate: '2026-03-05' },
  { id: 'a5', name: 'Felipe Santos', avatar: 'https://i.pravatar.cc/80?img=60', plan: 'VIP', value: 1350, status: 'paid', dueDate: '2026-03-01' },
  { id: 'a6', name: 'Isabela Torres', avatar: 'https://i.pravatar.cc/80?img=41', plan: 'Premium', value: 950, status: 'paid', dueDate: '2026-03-10' },
  { id: 'a7', name: 'Rafael Oliveira', avatar: 'https://i.pravatar.cc/80?img=68', plan: 'Basic', value: 680, status: 'overdue', dueDate: '2026-03-01' },
  { id: 'a8', name: 'Juliana Marques', avatar: 'https://i.pravatar.cc/80?img=56', plan: 'Premium', value: 950, status: 'paid', dueDate: '2026-03-05' },
  { id: 'a9', name: 'Bruno Mendes', avatar: 'https://i.pravatar.cc/80?img=59', plan: 'Basic', value: 680, status: 'inactive', dueDate: '' },
  { id: 'a10', name: 'Camila Ferreira', avatar: 'https://i.pravatar.cc/80?img=38', plan: 'Premium', value: 950, status: 'paid', dueDate: '2026-03-10' },
]

export const FRIENDS_DATA: Friend[] = [
  { id: 'a2', name: 'Ana Costa', avatar: 'https://i.pravatar.cc/80?img=47', isFriend: true },
  { id: 'a4', name: 'Mariana Lima', avatar: 'https://i.pravatar.cc/80?img=44', isFriend: true },
  { id: 'a5', name: 'Felipe Santos', avatar: 'https://i.pravatar.cc/80?img=60', isFriend: true },
  { id: 'a8', name: 'Juliana Marques', avatar: 'https://i.pravatar.cc/80?img=56', isFriend: false, hasRequest: true },
  { id: 'a6', name: 'Isabela Torres', avatar: 'https://i.pravatar.cc/80?img=41', isFriend: false },
  { id: 'a7', name: 'Rafael Oliveira', avatar: 'https://i.pravatar.cc/80?img=68', isFriend: false },
]

export const MENTORSHIP_CONTENT = [
  { id: 'mc1', title: 'Princípios da Recomposição Corporal', type: 'video', duration: '24 min', thumbnail: 'https://picsum.photos/seed/mentoria1/400/220', watched: true, category: 'Nutrição' },
  { id: 'mc2', title: 'Técnica Perfeita no Agachamento Livre', type: 'video', duration: '18 min', thumbnail: 'https://picsum.photos/seed/mentoria2/400/220', watched: true, category: 'Treino' },
  { id: 'mc3', title: 'Como Montar sua Semana de Treinos', type: 'pdf', duration: '12 páginas', thumbnail: 'https://picsum.photos/seed/mentoria3/400/220', watched: false, category: 'Planejamento' },
  { id: 'mc4', title: 'Fundamentos do Sono e Recuperação Muscular', type: 'video', duration: '31 min', thumbnail: 'https://picsum.photos/seed/mentoria4/400/220', watched: false, category: 'Saúde' },
  { id: 'mc5', title: 'Suplementação Inteligente — O que Realmente Funciona', type: 'video', duration: '19 min', thumbnail: 'https://picsum.photos/seed/mentoria5/400/220', watched: false, category: 'Nutrição' },
  { id: 'mc6', title: 'Mentalidade Vencedora na Jornada Fitness', type: 'podcast', duration: '45 min', thumbnail: 'https://picsum.photos/seed/mentoria6/400/220', watched: true, category: 'Mindset' },
]

export const SCHEDULED_MENTORSHIPS = [
  { id: 'sm1', title: 'Check-in Mensal — Revisão de Ciclo', date: '2026-03-18', time: '19:00', type: 'online', duration: 30, status: 'confirmed' },
  { id: 'sm2', title: 'Avaliação Física Trimestral', date: '2026-04-01', time: '07:30', type: 'presencial', duration: 60, status: 'scheduled' },
]
