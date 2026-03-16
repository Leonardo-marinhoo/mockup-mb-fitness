import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import PersonalLayout from './components/PersonalLayout'
import AlunoLayout from './components/AlunoLayout'
import PersonalDashboard from './pages/personal/PersonalDashboard'
import PersonalAlunos from './pages/personal/PersonalAlunos'
import PersonalTreinos from './pages/personal/PersonalTreinos'
import PersonalAgenda from './pages/personal/PersonalAgenda'
import PersonalFinanceiro from './pages/personal/PersonalFinanceiro'
import PersonalFeed from './pages/personal/PersonalFeed'
import PersonalChat from './pages/personal/PersonalChat'
import AlunoDashboard from './pages/aluno/AlunoDashboard'
import AlunoTreino from './pages/aluno/AlunoTreino'
import AlunoDieta from './pages/aluno/AlunoDieta'
import AlunoMedicoes from './pages/aluno/AlunoMedicoes'
import AlunoEvolucao from './pages/aluno/AlunoEvolucao'
import AlunoObjetivos from './pages/aluno/AlunoObjetivos'
import AlunoMentorias from './pages/aluno/AlunoMentorias'
import AlunoFeed from './pages/aluno/AlunoFeed'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/personal" element={<PersonalLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<PersonalDashboard />} />
          <Route path="alunos" element={<PersonalAlunos />} />
          <Route path="treinos" element={<PersonalTreinos />} />
          <Route path="agenda" element={<PersonalAgenda />} />
          <Route path="financeiro" element={<PersonalFinanceiro />} />
          <Route path="feed" element={<PersonalFeed />} />
          <Route path="chat" element={<PersonalChat />} />
        </Route>

        <Route path="/aluno" element={<AlunoLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AlunoDashboard />} />
          <Route path="treino" element={<AlunoTreino />} />
          <Route path="dieta" element={<AlunoDieta />} />
          <Route path="medicoes" element={<AlunoMedicoes />} />
          <Route path="evolucao" element={<AlunoEvolucao />} />
          <Route path="objetivos" element={<AlunoObjetivos />} />
          <Route path="mentorias" element={<AlunoMentorias />} />
          <Route path="feed" element={<AlunoFeed />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

