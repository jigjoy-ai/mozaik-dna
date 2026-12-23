import { ActivatorContract } from "./activator"

export interface ActivatorRegistry {
	get(name: string): ActivatorContract<any> | undefined
	register(name: string, activator: ActivatorContract<any>): void
}
