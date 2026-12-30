import { useState } from 'react'
import type { EventRecord } from './domain/types'
import { U01EventList } from './features/organizer/U01EventList'
import { U04EventEdit } from './features/organizer/U04EventEdit'
import { organizerRepository } from './storage/organizerRepository'

export default function App() {
  const [editingEvent, setEditingEvent] = useState<EventRecord | null>(null)

  if (editingEvent) {
    return (
      <U04EventEdit
        event={editingEvent}
        repository={organizerRepository}
        onSaved={setEditingEvent}
        onCancel={() => setEditingEvent(null)}
      />
    )
  }

  return <U01EventList repository={organizerRepository} onOpenEvent={setEditingEvent} />
}
