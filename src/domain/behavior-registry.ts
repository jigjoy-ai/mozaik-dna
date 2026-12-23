import { BehaviorContract } from "./behavior"

export interface BehaviorRegistry {
	get(name: string): BehaviorContract<any, any> | undefined
	register(name: string, behavior: BehaviorContract<any, any>): void
}
