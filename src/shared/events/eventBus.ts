import { EventEmitter } from "events";
import { IEventBus } from "../events/event.interface";

export class EventBus implements IEventBus {
    constructor(private readonly emitter: EventEmitter) {}

    Publish(eventName: string, payload: unknown): void {
        this.emitter.emit(eventName, payload);
    }

    Subscribe(eventName: string, handler: (payload: unknown) => void): void {
        this.emitter.on(eventName, handler);
    }

    Unsubscribe(eventName: string, handler: (payload: unknown) => void): void {
        this.emitter.off(eventName, handler);
    }
}