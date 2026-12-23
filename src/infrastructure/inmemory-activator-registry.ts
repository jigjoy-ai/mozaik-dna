import { ActivatorContract } from "@domain/activator"
import { ActivatorRegistry } from "@domain/activator-registry"

export class InMemoryActivatorRegistry implements ActivatorRegistry {
	private readonly activators: Map<string, ActivatorContract<any>> = new Map()

	register(name: string, activator: ActivatorContract<any>): void {
		this.activators.set(name, activator)
	}

	get(name: string): ActivatorContract<any> | undefined {
		return this.activators.get(name)
	}
}
