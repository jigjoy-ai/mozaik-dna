import { ActivatorRegistry } from "../domain/activator-registry"
import { BehaviorRegistry } from "../domain/behavior-registry"
import { Dna } from "../domain/dna"
import { DnaDefinition, DnaFactory } from "../domain/dna-factory"
import { TranslatorRegistry } from "../domain/translator-registry"
import { BehaviorEvaluator } from "./behavior-evaluator"

export class ExpressBehaviorUseCase {
	constructor(
		private readonly behaviorEvaluator: BehaviorEvaluator,
		private readonly activatorRegistry: ActivatorRegistry,
		private readonly translatorRegistry: TranslatorRegistry,
		private readonly behaviorRegistry: BehaviorRegistry,
	) {}

	async execute(definition: DnaDefinition, situation: unknown): Promise<unknown> {
		const dna = DnaFactory.create(definition)
		this.assertComplete(dna)

		const behavior = await this.behaviorEvaluator.findDominantBehavior(dna, situation)
		if (!behavior) {
			return undefined
		}

		const input = await this.translatorRegistry.get(behavior.getTranslator())!.translate(situation)
		return await this.behaviorRegistry.get(behavior.getName())!.perform(input)
	}

	/** A behavior can be a safeguard, so one that could never work is an error and is not skipped. */
	private assertComplete(dna: Dna): void {
		for (const behavior of dna.getBehaviors()) {
			if (!this.activatorRegistry.get(behavior.getActivator())) {
				throw new Error(`Activator "${behavior.getActivator()}" is not registered`)
			}
			if (!this.translatorRegistry.get(behavior.getTranslator())) {
				throw new Error(`Translator "${behavior.getTranslator()}" is not registered`)
			}
			if (!this.behaviorRegistry.get(behavior.getName())) {
				throw new Error(`Behavior "${behavior.getName()}" is not registered`)
			}
		}
	}
}
