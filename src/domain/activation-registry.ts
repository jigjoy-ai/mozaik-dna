import { ActivationContract } from "./activation"

export interface ActivationRegistry {
	get(name: string): ActivationContract<any> | undefined
	register(name: string, activation: ActivationContract<any>): void
}
