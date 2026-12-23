import { ActivationRegistry } from "../domain/activation-registry"
import { BehaviorRegistry } from "../domain/behavior-registry"
import { Dna } from "../domain/dna"
import { DnaDefinition, DnaFactory } from "../domain/dna-factory"
import { TranslationRegistry } from "../domain/translation-registry"
import { GeneEvaluator } from "./gene-evaluator"

export class ExpressGeneUseCase {
	constructor(
		private readonly geneEvaluator: GeneEvaluator,
		private readonly activationRegistry: ActivationRegistry,
		private readonly translationRegistry: TranslationRegistry,
		private readonly behaviorRegistry: BehaviorRegistry,
	) {}

	async execute(definition: DnaDefinition, situation: unknown): Promise<unknown> {
		const dna = DnaFactory.create(definition)
		this.assertComplete(dna)

		const gene = await this.geneEvaluator.findDominantGene(dna, situation)
		if (!gene) {
			return undefined
		}

		const input = await this.translationRegistry.get(gene.getTranslation())!.translate(situation)
		return await this.behaviorRegistry.get(gene.getBehavior())!.perform(input)
	}

	/** A gene is a safeguard, so one that could never work is an error and is not skipped. */
	private assertComplete(dna: Dna): void {
		for (const gene of dna.getGenes()) {
			if (!this.activationRegistry.get(gene.getActivation())) {
				throw new Error(`Activation "${gene.getActivation()}" is not registered`)
			}
			if (!this.translationRegistry.get(gene.getTranslation())) {
				throw new Error(`Translation "${gene.getTranslation()}" is not registered`)
			}
			if (!this.behaviorRegistry.get(gene.getBehavior())) {
				throw new Error(`Behavior "${gene.getBehavior()}" is not registered`)
			}
		}
	}
}
