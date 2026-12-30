import Dexie, { type Table } from 'dexie'
import type { EventId, EventRecord } from '../domain/types'

export class OrganizerDb extends Dexie {
  events!: Table<EventRecord, EventId>

  constructor(name = 'toyama-community-events') {
    super(name)
    this.version(1).stores({ events: '&eventId, updatedAt' })
  }
}

export const organizerDb = new OrganizerDb()
