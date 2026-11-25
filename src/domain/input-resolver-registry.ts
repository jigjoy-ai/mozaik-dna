import { InputResolverContract } from "./input-resolver"

export interface InputResolverRegistry {
	get(id: string): InputResolverContract<any, any> | undefined
	register(id: string, resolver: InputResolverContract<any, any>): void
}
