import { DnaBehavior } from "./dna-behavior"

export class Dna {
	private id: string
	private behaviors: DnaBehavior[]

	constructor(id: string, behaviors: DnaBehavior[]) {
		this.id = id
		this.behaviors = behaviors
	}

	addBehavior(behavior: DnaBehavior): void {
		this.behaviors.push(behavior)
	}

	removeBehavior(behavior: DnaBehavior): void {
		this.behaviors = this.behaviors.filter((b) => b.getId() !== behavior.getId())
	}

	getId(): string {
		return this.id
	}

	getBehaviors(): readonly DnaBehavior[] {
		return this.behaviors
	}
}
