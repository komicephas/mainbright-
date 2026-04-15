import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { onRequest } from 'firebase-functions/v2/https'
import { authPictogram } from './auth/authPictogram'
import { authVoice } from './auth/authVoice'
import { sendOTP } from './auth/sendOTP'
import { verifyOTP } from './auth/verifyOTP'

const app = express()
app.use(helmet())
app.use(cors({ origin: true }))
app.use(express.json())

app.get('/health', (_request, response) => {
  response.json({ status: 'ok', service: 'main-bridge-functions' })
})

app.post('/auth/login/voice', (request, response) => {
  void authVoice(request, response)
})

app.post('/auth/login/pictogram', (request, response) => {
  void authPictogram(request, response)
})

app.post('/auth/otp/send', (request, response) => {
  void sendOTP(request, response)
})

app.post('/auth/otp/verify', (request, response) => {
  void verifyOTP(request, response)
})

export const api = onRequest({ region: 'europe-west1' }, app)
