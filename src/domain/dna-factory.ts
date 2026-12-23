import { Dna } from "./dna"
import { Gene, GeneDefinition } from "./gene"

export type DnaDefinition = {
	genes: GeneDefinition[]
}

export class DnaFactory {
	static create(definition: DnaDefinition): Dna {
		return new Dna(
			crypto.randomUUID(),
			definition.genes.map((gene) => Gene.create(gene)),
		)
	}
}
