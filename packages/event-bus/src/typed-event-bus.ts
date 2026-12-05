import { randomUUID } from 'node:crypto';
import {
  EventIdSchema,
  type DomainEventEnvelope,
  type DomainEventMap,
  type DomainEventName,
} from '@afrciq/contracts';

export type DomainEventHandler<K extends DomainEventName> = (
  envelope: DomainEventEnvelope<K>,
) => Promise<void> | void;

export type EventErrorReporter = (eventName: DomainEventName, errorMessage: string) => void;

export interface EventBusPort {
  publish<K extends DomainEventName>(eventName: K, payload: DomainEventMap[K]): void;
  subscribe<K extends DomainEventName>(
    eventName: K,
    handler: DomainEventHandler<K>,
  ): () => void;
}

type HandlerRegistry = {
  [K in DomainEventName]: Set<DomainEventHandler<K>>;
};

function createEmptyRegistry(): HandlerRegistry {
  return {
    'user.registered': new Set(),
    'assessment.started': new Set(),
    'assessment.completed': new Set(),
    'profile.completed': new Set(),
    'opportunity.published': new Set(),
    'opportunity.viewed': new Set(),
  };
}

/**
 * High-throughput, strictly typed in-process Event Bus.
 * Dispatches subscribers asynchronously on the microtask queue so HTTP write
 * paths return immediately without blocking on analytics or secondary side effects.
 * Implements `EventBusPort` so it can be swapped for a Redis/BullMQ adapter later.
 */
export class InMemoryTypedEventBus implements EventBusPort {
  private readonly registry: HandlerRegistry = createEmptyRegistry();
  private readonly onError: EventErrorReporter;

  constructor(onError?: EventErrorReporter) {
    this.onError =
      onError ??
      ((eventName, errorMessage) => {
        console.error(`[EventBus] Subscriber failed for "${eventName}": ${errorMessage}`);
      });
  }

  public publish<K extends DomainEventName>(eventName: K, payload: DomainEventMap[K]): void {
    const handlers = this.registry[eventName];
    if (handlers.size === 0) {
      return;
    }

    const envelope: DomainEventEnvelope<K> = {
      eventId: EventIdSchema.parse(randomUUID()),
      eventName,
      occurredAt: new Date().toISOString(),
      payload,
    };

    for (const handler of handlers) {
      queueMicrotask(() => {
        void Promise.resolve()
          .then(() => handler(envelope))
          .catch((error: Error) => {
            this.onError(eventName, error.message);
          });
      });
    }
  }

  public subscribe<K extends DomainEventName>(
    eventName: K,
    handler: DomainEventHandler<K>,
  ): () => void {
    const handlers = this.registry[eventName];
    handlers.add(handler);
    return () => {
      handlers.delete(handler);
    };
  }
}
