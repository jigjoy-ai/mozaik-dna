# Mozaik DNA

DNA for AI agents: behavior enforced by code and swappable at runtime.

An agent's **DNA** is its list of **behaviors**. Before the agent does something important, such as editing a file, your harness checks the list. The model doesn't do the check, so it can't skip a behavior. To change how the agent behaves, you change the list, even while the agent is running. That change is a **mutation**.

Each behavior in the DNA has:

- **Activator** decides if the behavior is active in this situation.
- **Translator** maps the situation (state, context, event) to the input of the behavior.
- **Behavior** is what the agent does.
- **Dominance** decides which behavior is expressed when several are active.

## Why not a skill or plain code?

- **A skill** is easy to change, but the model can misread it, forget it or leave it out.
- **Plain code** can't be skipped, but it stays the same until you deploy it again.
- **DNA** can't be skipped, and you can change it while the agent runs.

DNA works only where your harness calls the engine, so call it before every step you want to guard.

## Install

```bash
npm install @jigjoy/mozaik-dna
```

## Usage

A coding agent is about to edit a file. Usually it can go ahead. If another agent has changed the file in the meantime, it should reconsider. If the file is protected, it should wait for approval.

```ts
import {
	Activator,
	ActivatorContract,
	Behavior,
	BehaviorContract,
	DnaDefinition,
	Translator,
	TranslatorContract,
	expressBehavior,
} from "@jigjoy/mozaik-dna"

type PendingEdit = {
	path: string
	readRevision: string
	currentRevision: string
	isProtected: boolean
}

type EditInput = { path: string }
```

The decorators register each class under its `name`. They are standard JavaScript decorators, so leave `experimentalDecorators` off, and import the files with your classes before you call `expressBehavior`.

### Activator

```ts
@Activator({ name: "edit-pending" })
class EditPending extends ActivatorContract<PendingEdit> {
	isSatisfiedBy(edit: PendingEdit) {
		return edit.path.length > 0
	}
}

@Activator({ name: "revision-changed" })
class RevisionChanged extends ActivatorContract<PendingEdit> {
	isSatisfiedBy(edit: PendingEdit) {
		return edit.readRevision !== edit.currentRevision
	}
}

@Activator({ name: "file-protected" })
class FileProtected extends ActivatorContract<PendingEdit> {
	isSatisfiedBy(edit: PendingEdit) {
		return edit.isProtected
	}
}
```

Activators can be combined with `and`, `or` and `not`.

### Translator

```ts
@Translator({ name: "edit-input" })
class EditInputTranslator implements TranslatorContract<PendingEdit, EditInput> {
	translate(edit: PendingEdit) {
		return { path: edit.path }
	}
}
```

### Behavior

```ts
@Behavior({ name: "apply-edit" })
class ApplyEdit implements BehaviorContract<EditInput, string> {
	perform({ path }: EditInput) {
		return `apply ${path}`
	}
}

@Behavior({ name: "reconsider-edit" })
class ReconsiderEdit implements BehaviorContract<EditInput, string> {
	perform({ path }: EditInput) {
		return `reconsider ${path}`
	}
}

@Behavior({ name: "wait-for-approval" })
class WaitForApproval implements BehaviorContract<EditInput, string> {
	perform({ path }: EditInput) {
		return `wait for approval of ${path}`
	}
}
```

### DNA

The active behavior with the highest `dominance` is expressed. If you leave it out, it is `0`. On a tie, the earlier one is expressed.

```ts
const dna: DnaDefinition = {
	behaviors: [
		{ behavior: "apply-edit", activator: "edit-pending", translator: "edit-input" },
		{ behavior: "reconsider-edit", activator: "revision-changed", translator: "edit-input", dominance: 10 },
		{ behavior: "wait-for-approval", activator: "file-protected", translator: "edit-input", dominance: 20 },
	],
}
```

### Expression

```ts
const edit = { path: "src/app.ts", readRevision: "a1", currentRevision: "a1", isProtected: false }

await expressBehavior(dna, edit)
// "apply src/app.ts"

await expressBehavior(dna, { ...edit, currentRevision: "b2" })
// "reconsider src/app.ts"

await expressBehavior(dna, { ...edit, currentRevision: "b2", isProtected: true })
// "wait for approval of src/app.ts"
```

If no behavior is active, `expressBehavior` returns `undefined`.

If the DNA names an activator, translator or behavior that isn't registered, `expressBehavior` throws an error, even when that behavior isn't active. A safeguard with a typo in its name should never be skipped silently.

### Mutation

Change, add or remove a behavior while the agent is running. The next `expressBehavior` call uses the new DNA.

A release starts, so every edit now waits for approval:

```ts
dna.behaviors[0].behavior = "wait-for-approval"

await expressBehavior(dna, edit)
// "wait for approval of src/app.ts"
```

The package doesn't limit who can mutate the DNA. If you let the agent do it through a tool, decide which behaviors it may change.
