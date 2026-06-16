import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Menubar } from 'primereact/menubar'
import CandidateForm from './components/CandidateForm'
import AdminTable from './components/AdminTable'
import 'primereact/resources/themes/lara-light-blue/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'
import './App.css'

const items = [
  { label: 'Apply', icon: 'pi pi-file', command: () => window.location.href = '/' },
  { label: 'Admin', icon: 'pi pi-users', command: () => window.location.href = '/admin' },
]

export default function App() {
  return (
    <BrowserRouter>
      <Menubar model={items} />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<CandidateForm />} />
          <Route path="/admin" element={<AdminTable />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
