import { Global, Module } from '@nestjs/common';
import { InMemoryTypedEventBus, type EventBusPort } from '@afrciq/event-bus';

export const EVENT_BUS_PORT = Symbol('EVENT_BUS_PORT');

@Global()
@Module({
  providers: [
    {
      provide: EVENT_BUS_PORT,
      useFactory: (): EventBusPort => new InMemoryTypedEventBus(),
    },
  ],
  exports: [EVENT_BUS_PORT],
})
export class EventBusModule {}
