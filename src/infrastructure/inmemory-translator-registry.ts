import { TranslatorContract } from "@domain/translator"
import { TranslatorRegistry } from "@domain/translator-registry"

export class InMemoryTranslatorRegistry implements TranslatorRegistry {
	private readonly translators: Map<string, TranslatorContract<any, any>> = new Map()

	register(name: string, translator: TranslatorContract<any, any>): void {
		this.translators.set(name, translator)
	}

	get(name: string): TranslatorContract<any, any> | undefined {
		return this.translators.get(name)
	}
}
