import type { Request, Response } from 'express'

export const authVoice = async (request: Request, response: Response): Promise<void> => {
  const { voiceHash } = request.body as { voiceHash?: string }

  if (!voiceHash || voiceHash.length < 32) {
    response.status(401).json({
      code: 'VOICE_NOT_RECOGNIZED',
      message: 'Voix non reconnue',
      tts_message: 'Voix non reconnue. Veuillez recommencer.'
    })
    return
  }

  response.json({
    token: `voice-${voiceHash.slice(0, 12)}`,
    mode: 'voice'
  })
}
