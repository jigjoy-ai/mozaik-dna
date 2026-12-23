import { ActivatorRegistry } from "../domain/activator-registry"
import { BehaviorRegistry } from "../domain/behavior-registry"
import { Dna } from "../domain/dna"
import { DnaDefinition, DnaFactory } from "../domain/dna-factory"
import { TranslatorRegistry } from "../domain/translator-registry"
import { GeneEvaluator } from "./gene-evaluator"

export class ExpressGeneUseCase {
	constructor(
		private readonly geneEvaluator: GeneEvaluator,
		private readonly activatorRegistry: ActivatorRegistry,
		private readonly translatorRegistry: TranslatorRegistry,
		private readonly behaviorRegistry: BehaviorRegistry,
	) {}

	async execute(definition: DnaDefinition, situation: unknown): Promise<unknown> {
		const dna = DnaFactory.create(definition)
		this.assertComplete(dna)

		const gene = await this.geneEvaluator.findDominantGene(dna, situation)
		if (!gene) {
			return undefined
		}

		const input = await this.translatorRegistry.get(gene.getTranslator())!.translate(situation)
		return await this.behaviorRegistry.get(gene.getBehavior())!.perform(input)
	}

	/** A gene is a safeguard, so one that could never work is an error and is not skipped. */
	private assertComplete(dna: Dna): void {
		for (const gene of dna.getGenes()) {
			if (!this.activatorRegistry.get(gene.getActivator())) {
				throw new Error(`Activator "${gene.getActivator()}" is not registered`)
			}
			if (!this.translatorRegistry.get(gene.getTranslator())) {
				throw new Error(`Translator "${gene.getTranslator()}" is not registered`)
			}
			if (!this.behaviorRegistry.get(gene.getBehavior())) {
				throw new Error(`Behavior "${gene.getBehavior()}" is not registered`)
			}
		}
	}
}
