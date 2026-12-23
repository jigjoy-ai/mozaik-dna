import { ActivationContract } from "@domain/activation"
import { ActivationRegistry } from "@domain/activation-registry"

export class InMemoryActivationRegistry implements ActivationRegistry {
	private readonly activations: Map<string, ActivationContract<any>> = new Map()

	register(name: string, activation: ActivationContract<any>): void {
		this.activations.set(name, activation)
	}

	get(name: string): ActivationContract<any> | undefined {
		return this.activations.get(name)
	}
}
