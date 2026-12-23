export type GeneDefinition = {
	activation: string
	translation: string
	behavior: string
	/** When several genes are active, the one with the highest dominance is expressed. Defaults to 0. */
	dominance?: number
}

export type GeneRecord = GeneDefinition & { id: string }

export class Gene {
	private constructor(
		private readonly id: string,
		private readonly activation: string,
		private readonly translation: string,
		private readonly behavior: string,
		private readonly dominance: number,
	) {}

	getId(): string {
		return this.id
	}

	getActivation(): string {
		return this.activation
	}

	getTranslation(): string {
		return this.translation
	}

	getBehavior(): string {
		return this.behavior
	}

	getDominance(): number {
		return this.dominance
	}

	static create(definition: GeneDefinition): Gene {
		return Gene.rehydrate({ id: crypto.randomUUID(), ...definition })
	}

	static rehydrate(record: GeneRecord): Gene {
		return new Gene(record.id, record.activation, record.translation, record.behavior, record.dominance ?? 0)
	}
}
