import type { Request, Response } from 'express'

export const sendOTP = async (request: Request, response: Response): Promise<void> => {
  const { phone } = request.body as { phone?: string }
  const otp = '1234'

  if (!phone) {
    response.status(400).json({
      code: 'PHONE_REQUIRED',
      message: 'Téléphone requis',
      tts_message: 'Numéro de téléphone requis.'
    })
    return
  }

  response.json({
    phone,
    otp,
    ttl_minutes: 10
  })
}
