import { ActivatorRegistry } from "../domain/activator-registry"
import { Dna } from "../domain/dna"
import { DnaBehavior } from "../domain/dna-behavior"

export class BehaviorEvaluator {
	constructor(private readonly activatorRegistry: ActivatorRegistry) {}

	/** The behavior to express: of the active ones, the one with the highest dominance. On a tie, the earlier one. */
	async findDominantBehavior(dna: Dna, situation: unknown): Promise<DnaBehavior | undefined> {
		let dominant: DnaBehavior | undefined

		for (const behavior of dna.getBehaviors()) {
			const activator = this.activatorRegistry.get(behavior.getActivator())!
			if (!(await activator.isSatisfiedBy(situation))) {
				continue
			}
			if (!dominant || behavior.getDominance() > dominant.getDominance()) {
				dominant = behavior
			}
		}

		return dominant
	}
}
