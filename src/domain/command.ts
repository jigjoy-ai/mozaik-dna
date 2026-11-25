export interface CommandContract<TInput = unknown, TOutput = unknown> {
	invoke(input: TInput): Promise<TOutput> | TOutput
}
