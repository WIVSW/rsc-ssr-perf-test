declare module 'react-server-dom-parcel/client.edge' {
  export function createFromReadableStream<T>(
    stream: ReadableStream,
  ): Promise<T>;
}