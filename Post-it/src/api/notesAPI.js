const BASE_URL = 'https://postit.zoul.dev'

export async function getNotes() {
  const response = await fetch(`${BASE_URL}/notes`, {
    headers: { 'Content-Type': 'application/json' }
  })
  const data = await response.json()
  return data.notes
}

export async function getNote(id) {
  const response = await fetch(`${BASE_URL}/notes/${id}`, {
    headers: { 'Content-Type': 'application/json' }
  })
  const data = await response.json()
  console.log('getNote response:', data)
  return data.note || data
}

export async function createNote(title, content) {
  const response = await fetch(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content: [content] })
  })
  const data = await response.json()
  return data
}

export async function deleteNote(id) {
  await fetch(`${BASE_URL}/notes/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' }
  })
}

export async function updateNote(id, title, content) {
  const response = await fetch(`${BASE_URL}/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content: [content] })
  })
  const data = await response.json()
  return data
}
