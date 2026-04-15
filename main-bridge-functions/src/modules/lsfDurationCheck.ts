export const lsfDurationCheck = (
  audioDurationSeconds: number,
  lsfDurationSeconds: number
): boolean => lsfDurationSeconds <= audioDurationSeconds * 1.05
