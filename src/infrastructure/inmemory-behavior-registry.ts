import { BehaviorContract } from "@domain/behavior"
import { BehaviorRegistry } from "@domain/behavior-registry"

export class InMemoryBehaviorRegistry implements BehaviorRegistry {
	private readonly behaviors: Map<string, BehaviorContract<any, any>> = new Map()

	register(name: string, behavior: BehaviorContract<any, any>): void {
		this.behaviors.set(name, behavior)
	}

	get(name: string): BehaviorContract<any, any> | undefined {
		return this.behaviors.get(name)
	}
}
