import { createFileRoute } from '@tanstack/react-router'
import AstroVote from '../components/AstroVote'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return <AstroVote />
}
