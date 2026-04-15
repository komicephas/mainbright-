export const publishCheck = (lsfVideoPath?: string): { allowed: boolean; reason?: string } => {
  if (!lsfVideoPath) {
    return {
      allowed: false,
      reason: 'La publication est bloquée tant que la vidéo LSF est absente.'
    }
  }

  return { allowed: true }
}
