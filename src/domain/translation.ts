export interface TranslationContract<TSituation = unknown, TInput = unknown> {
	translate(situation: TSituation): Promise<TInput> | TInput
}
