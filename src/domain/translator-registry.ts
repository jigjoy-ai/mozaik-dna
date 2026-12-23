import { TranslatorContract } from "./translator"

export interface TranslatorRegistry {
	get(name: string): TranslatorContract<any, any> | undefined
	register(name: string, translator: TranslatorContract<any, any>): void
}
