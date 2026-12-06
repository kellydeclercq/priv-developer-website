import { useParams } from 'react-router'
import PagePlaceholder from '../components/PagePlaceholder.tsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  return <PagePlaceholder title={`Project: ${slug}`} />
}
