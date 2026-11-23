export async function sellerRequest(action, data, signal) {
  const response = await fetch('/api/sellers/' + action, {
    signal,
    ...(data === undefined ? {} : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
  })
  if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Seller service is unavailable.')
  const result = await response.json()
  if (!response.ok) throw new Error(result.error)
  return result
}
