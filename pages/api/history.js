
import { historyByUser } from './generate'

export default function handler(req, res) {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'unknown'
  res.status(200).json({ history: historyByUser[ip] || [] })
}
