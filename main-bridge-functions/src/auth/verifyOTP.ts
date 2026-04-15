import type { Request, Response } from 'express'

export const verifyOTP = async (request: Request, response: Response): Promise<void> => {
  const { phone, otp } = request.body as { phone?: string; otp?: string }

  if (!phone || otp !== '1234') {
    response.status(401).json({
      code: 'OTP_INVALID',
      message: 'OTP invalide',
      tts_message: 'Code invalide. Veuillez recommencer.'
    })
    return
  }

  response.json({
    token: `otp-${phone}`,
    mode: 'otp'
  })
}
