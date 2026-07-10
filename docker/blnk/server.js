import express from 'express'

const app = express()
app.use(express.json())

const wallets = {}
const transactions = []
let txCounter = 0

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'blnk-mock' })
})

app.get('/api/wallets/by-user/:userId', (req, res) => {
  const wallet = Object.values(wallets).find(w => w.externalRef === req.params.userId)
  if (!wallet) return res.sendStatus(404)
  res.json({ id: wallet.id, balance: wallet.balance, externalRef: wallet.externalRef })
})

app.get('/api/wallets/:walletId', (req, res) => {
  const wallet = wallets[req.params.walletId]
  if (!wallet) return res.sendStatus(404)
  res.json({ id: wallet.id, balance: wallet.balance, externalRef: wallet.externalRef })
})

app.post('/api/wallets', (req, res) => {
  const id = `blnk_wallet_${Object.keys(wallets).length + 1}`
  wallets[id] = { id, balance: 0, ...req.body, createdAt: new Date().toISOString() }
  res.status(201).json(wallets[id])
})

app.post('/api/transactions', (req, res) => {
  txCounter++
  const id = `blnk_tx_${txCounter}`
  const ref = `BREF-${Date.now()}-${txCounter}`
  const tx = {
    id,
    reference: ref,
    status: 'CONFIRMED',
    ...req.body,
    createdAt: new Date().toISOString(),
  }
  transactions.push(tx)

  if (req.body.walletId && wallets[req.body.walletId]) {
    const amt = req.body.amount || 0
    if (req.body.type === 'DEBIT' || req.body.type === 'TRANSFER') {
      wallets[req.body.walletId].balance -= amt
    } else if (req.body.type === 'CREDIT') {
      wallets[req.body.walletId].balance += amt
    }
  }

  res.status(201).json(tx)
})

app.get('/api/transactions/:id', (req, res) => {
  const tx = transactions.find(t => t.id === req.params.id)
  if (!tx) return res.sendStatus(404)
  res.json(tx)
})

app.listen(3001, () => {
  console.log('BLNK mock server running on port 3001')
})
