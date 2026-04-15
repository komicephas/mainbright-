import { describe, expect, it } from 'vitest'
import { createPictogramHash, createVoiceHash, shufflePictograms } from './voiceHash'

describe('voiceHash services', () => {
  it('creates a stable voice hash', async () => {
    const hash = await createVoiceHash('Afi', 'salt-demo')
    expect(hash).toHaveLength(64)
    expect(hash).toBe(await createVoiceHash('Afi', 'salt-demo'))
  })

  it('creates a pictogram hash', async () => {
    const hash = await createPictogramHash(['sun', 'tree', 'fish'], 'salt-demo')
    expect(hash).toHaveLength(64)
  })

  it('shuffles deterministically with a seed', () => {
    expect(shufflePictograms(['a', 'b', 'c'], 1)).toEqual(['b', 'c', 'a'])
  })
})
