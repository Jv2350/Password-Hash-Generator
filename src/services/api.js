export async function fetchAlgorithms() {
  const response = await fetch('/api/algorithms')

  if (!response.ok) {
    throw new Error('Unable to load algorithm catalog.')
  }

  return response.json()
}

export async function processOperation(payload) {
  const response = await fetch('/api/process', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Unable to process the selected operation.')
  }

  return data
}

