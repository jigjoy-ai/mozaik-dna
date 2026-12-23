import { ActivatorRegistry } from "../domain/activator-registry"
import { Dna } from "../domain/dna"
import { Gene } from "../domain/gene"

export class GeneEvaluator {
	constructor(private readonly activatorRegistry: ActivatorRegistry) {}

	/** The gene to express: of the active ones, the one with the highest dominance. On a tie, the earlier one. */
	async findDominantGene(dna: Dna, situation: unknown): Promise<Gene | undefined> {
		let dominant: Gene | undefined

		for (const gene of dna.getGenes()) {
			const activator = this.activatorRegistry.get(gene.getActivator())!
			if (!(await activator.isSatisfiedBy(situation))) {
				continue
			}
			if (!dominant || gene.getDominance() > dominant.getDominance()) {
				dominant = gene
			}
		}

		return dominant
	}
}
