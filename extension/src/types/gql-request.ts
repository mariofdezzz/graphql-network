export type GqlRequest =
  QueryRequest | MutationRequest | SubscriptionRequest | UnknownRequest

type BaseRequest = {
  id: string
  name: string
  startedAt: number
  url: string
  method: string
  // requestHeaders: Header[]
  // payload: GqlPayload
  // files?: FileMetadata[]
  // initiator: Initiator
}

type HttpRequest = BaseRequest & {
  transport: 'http'
  // result:
  //   | { state: 'pending' }
  //   | {
  //       state: 'done'
  //       status: number
  //       responseHeaders: Header[]
  //       size: number
  //       timings: Phases
  //       body: unknown
  //       errors: number
  //       preflight?: Preflight
  //     }
  //   | { state: 'failed'; reason: 'cancelled' | 'network' | 'cors'; errorText: string }
}

type QueryRequest = BaseRequest & {
  operation: 'query'
}

type MutationRequest = BaseRequest & {
  operation: 'mutation'
}

type StreamRequest = BaseRequest & {
  transport: 'ws' | 'sse'
  // result:
  //   | { state: 'connecting' }
  //   | { state: 'open'; status: number; responseHeaders: Header[]; timings: Phases }
  //   | { state: 'closed'; status: number; closedAt: number }
  // stream: Stream
}

type SubscriptionRequest = BaseRequest & {
  operation: 'subscription'
  transport: 'ws' | 'sse'
}

type UnknownRequest = BaseRequest & {
  operation: 'unknown'
}
