import { TranslationContract } from "./translation"

export interface TranslationRegistry {
	get(name: string): TranslationContract<any, any> | undefined
	register(name: string, translation: TranslationContract<any, any>): void
}
