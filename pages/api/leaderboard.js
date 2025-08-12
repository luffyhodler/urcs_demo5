
import { results } from './generate'

export default function handler(req, res) {
  const sorted = [...results].sort((a, b) => b.number - a.number).slice(0, 10)
  res.status(200).json({ leaderboard: sorted })
}
