export type BehaviorDefinition = {
	activator: string
	translator: string
	behavior: string
	/** When several behaviors are active, the one with the highest dominance is expressed. Defaults to 0. */
	dominance?: number
}

export type BehaviorRecord = BehaviorDefinition & { id: string }

export class DnaBehavior {
	private constructor(
		private readonly id: string,
		private readonly activator: string,
		private readonly translator: string,
		private readonly name: string,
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

	getName(): string {
		return this.name
	}

	getDominance(): number {
		return this.dominance
	}

	static create(definition: BehaviorDefinition): DnaBehavior {
		return DnaBehavior.rehydrate({ id: crypto.randomUUID(), ...definition })
	}

	static rehydrate(record: BehaviorRecord): DnaBehavior {
		return new DnaBehavior(record.id, record.activator, record.translator, record.behavior, record.dominance ?? 0)
	}
}
