export interface BehaviorContract<TInput = unknown, TOutput = unknown> {
	perform(input: TInput): Promise<TOutput> | TOutput
}
