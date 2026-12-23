export type GeneDefinition = {
	activator: string
	translator: string
	behavior: string
	/** When several genes are active, the one with the highest dominance is expressed. Defaults to 0. */
	dominance?: number
}

export type GeneRecord = GeneDefinition & { id: string }

export class Gene {
	private constructor(
		private readonly id: string,
		private readonly activator: string,
		private readonly translator: string,
		private readonly behavior: string,
		private readonly dominance: number,
	) {}

	getId(): string {
		return this.id
	}

	getActivator(): string {
		return this.activator
	}

	getTranslator(): string {
		return this.translator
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
		return new Gene(record.id, record.activator, record.translator, record.behavior, record.dominance ?? 0)
	}
}
