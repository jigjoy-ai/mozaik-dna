export interface InputResolverContract<I, R> {
	resolve(input: I): Promise<R>
}
