export interface IEventBus {
    Publish(eventName: string, payload: unknown): void;
    Subscribe(eventName: string, handler: (payload: unknown) => void): void;
    Unsubscribe(eventName: string, handler: (payload: unknown) => void): void;
}