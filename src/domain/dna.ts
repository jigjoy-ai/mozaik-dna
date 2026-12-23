import { Gene } from "./gene"

export class Dna {
	private id: string
	private genes: Gene[]

	constructor(id: string, genes: Gene[]) {
		this.id = id
		this.genes = genes
	}

	addGene(gene: Gene): void {
		this.genes.push(gene)
	}

	removeGene(gene: Gene): void {
		this.genes = this.genes.filter((g) => g.getId() !== gene.getId())
	}

	getId(): string {
		return this.id
	}

	getGenes(): readonly Gene[] {
		return this.genes
	}
}
