import { describe, expect, it } from 'vitest';
import { UserIdSchema } from '@afrciq/contracts';
import { InMemoryTypedEventBus } from './typed-event-bus.js';

describe('InMemoryTypedEventBus', () => {
  it('delivers strongly typed event envelopes asynchronously', async () => {
    const bus = new InMemoryTypedEventBus();
    const receivedUserIds: string[] = [];

    const unsubscribe = bus.subscribe('user.registered', (envelope) => {
      receivedUserIds.push(envelope.payload.userId);
    });

    const userId = UserIdSchema.parse('550e8400-e29b-41d4-a716-446655440000');
    bus.publish('user.registered', {
      userId,
      role: 'USER',
      registeredAt: new Date().toISOString(),
    });

    // Non-blocking: handler runs on microtask queue
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 10);
    });

    expect(receivedUserIds).toEqual([userId]);
    unsubscribe();
  });

  it('isolates failing subscribers without crashing other subscribers', async () => {
    const reportedErrors: string[] = [];
    const bus = new InMemoryTypedEventBus((eventName, message) => {
      reportedErrors.push(`${eventName}:${message}`);
    });

    let healthySubscriberRan = false;

    bus.subscribe('user.registered', () => {
      throw new Error('simulated subscriber failure');
    });

    bus.subscribe('user.registered', () => {
      healthySubscriberRan = true;
    });

    const userId = UserIdSchema.parse('550e8400-e29b-41d4-a716-446655440001');
    bus.publish('user.registered', {
      userId,
      role: 'USER',
      registeredAt: new Date().toISOString(),
    });

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 10);
    });

    expect(healthySubscriberRan).toBe(true);
    expect(reportedErrors).toEqual(['user.registered:simulated subscriber failure']);
  });
});
