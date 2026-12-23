import { Dna } from "./dna"
import { DnaBehavior, BehaviorDefinition } from "./dna-behavior"

export type DnaDefinition = {
	behaviors: BehaviorDefinition[]
}

export class DnaFactory {
	static create(definition: DnaDefinition): Dna {
		return new Dna(
			crypto.randomUUID(),
			definition.behaviors.map((behavior) => DnaBehavior.create(behavior)),
		)
	}
}
