import { CommandContract } from "./command"

export interface CommandRegistry {
	get(id: string): CommandContract<any, any> | undefined
	register(id: string, command: CommandContract<any, any>): void
}
