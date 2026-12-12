import { resume } from '@/lib/siteMeta'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return <footer className="wrap links">
    <a href="https://github.com/do-tommy">GitHub</a>
    <a href="https://www.linkedin.com/in/tommy-do-9aaa26169/">LinkedIn</a>
    <a href={resume}>Resume</a>
    <a href="#landing">Back to top <ArrowUp size={16}/></a>
  </footer>
}
