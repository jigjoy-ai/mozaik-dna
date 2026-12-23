import { TranslationContract } from "@domain/translation"
import { TranslationRegistry } from "@domain/translation-registry"

export class InMemoryTranslationRegistry implements TranslationRegistry {
	private readonly translations: Map<string, TranslationContract<any, any>> = new Map()

	register(name: string, translation: TranslationContract<any, any>): void {
		this.translations.set(name, translation)
	}

	get(name: string): TranslationContract<any, any> | undefined {
		return this.translations.get(name)
	}
}
