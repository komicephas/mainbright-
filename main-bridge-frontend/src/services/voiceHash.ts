const encoder = new TextEncoder()

const toHex = (buffer: ArrayBuffer): string =>
  Array.from(new Uint8Array(buffer))
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('')

export const createVoiceHash = async (
  transcript: string,
  salt: string
): Promise<string> => {
  const normalized = transcript.trim().toLowerCase()
  const payload = encoder.encode(`${normalized}:${salt}`)
  const digest = await crypto.subtle.digest('SHA-256', payload)
  return toHex(digest)
}

export const createPictogramHash = async (
  orderedIds: string[],
  salt: string
): Promise<string> => {
  const payload = encoder.encode(`${orderedIds.join('-')}:${salt}`)
  const digest = await crypto.subtle.digest('SHA-256', payload)
  return toHex(digest)
}

export const shufflePictograms = <T>(items: T[], seed = Date.now()): T[] => {
  let state = seed
  const next = (): number => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }

  const output = [...items]
  for (let index = output.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(next() * (index + 1))
    ;[output[index], output[swapIndex]] = [output[swapIndex], output[index]]
  }
  return output
}
