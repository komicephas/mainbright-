import type { Request, Response } from 'express'

export const authPictogram = async (
  request: Request,
  response: Response
): Promise<void> => {
  const { orderedIds, pictogramHash } = request.body as {
    orderedIds?: string[]
    pictogramHash?: string
  }

  if (!Array.isArray(orderedIds) || orderedIds.length !== 3 || !pictogramHash) {
    response.status(400).json({
      code: 'PICTOGRAM_INVALID',
      message: 'Sélection pictogramme invalide',
      tts_message: 'Sélection pictogramme invalide. Veuillez recommencer.'
    })
    return
  }

  response.json({
    token: `picto-${pictogramHash.slice(0, 12)}`,
    mode: 'pictogram'
  })
}
