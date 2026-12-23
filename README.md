# Mozaik Rule Engine

Give your AI agent DNA: rules that run in code and decide how the agent behaves in each situation.

The engine implements the **Adaptive DNA** pattern, also known as Epigenetics. In biology, cells with the same DNA behave differently, because their environment decides which genes are active. An agent can work the same way. Its DNA stays the same, and the situation decides which gene is expressed.

- **DNA** is the set of genes an agent carries.
- A **gene** is one rule. It has three parts:
    - **Activation** decides if the gene is active in this situation.
    - **Translation** maps the situation (state, context, event) to the input of the behavior.
    - **Behavior** is what the agent does.
- **Dominance** decides which gene is expressed when several are active.

## Why not a skill or a prompt?

A skill is text. The model reads it and decides what to do with it, so it can misread a rule, forget it or leave it out.

A gene is code. The model doesn't decide if it runs. Every time your harness calls `expressGene`, the engine checks every gene, and the agent can't change its DNA unless you give it a way to.

Use a skill to teach the agent how to do something well. Use a gene for what must always hold, like "a protected file waits for approval".

A gene protects only the places where your harness calls the engine, so call it before every step you want to guard.

## Install

```bash
npm install @jigjoy/mozaik-rule-engine
```

## Usage

A coding agent is about to edit a file. Usually it can go ahead. If another agent has changed the file in the meantime, it should reconsider. If the file is protected, it should wait for approval.

```ts
import {
	Activation,
	ActivationContract,
	Behavior,
	BehaviorContract,
	DnaDefinition,
	Translation,
	TranslationContract,
	expressGene,
} from "@jigjoy/mozaik-rule-engine"

type PendingEdit = {
	path: string
	readRevision: string
	currentRevision: string
	isProtected: boolean
}

type EditInput = { path: string }
```

The decorators register each class under its `name`. They are standard JavaScript decorators, so leave `experimentalDecorators` off, and import the files with your classes before you call `expressGene`.

### Activation

```ts
@Activation({ name: "edit-pending" })
class EditPending extends ActivationContract<PendingEdit> {
	isActivatedBy(edit: PendingEdit) {
		return edit.path.length > 0
	}
}

@Activation({ name: "revision-changed" })
class RevisionChanged extends ActivationContract<PendingEdit> {
	isActivatedBy(edit: PendingEdit) {
		return edit.readRevision !== edit.currentRevision
	}
}

@Activation({ name: "file-protected" })
class FileProtected extends ActivationContract<PendingEdit> {
	isActivatedBy(edit: PendingEdit) {
		return edit.isProtected
	}
}
```

Activations can be combined with `and`, `or` and `not`.

### Translation

```ts
@Translation({ name: "edit-input" })
class EditInputTranslation implements TranslationContract<PendingEdit, EditInput> {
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

The gene with the highest `dominance` is expressed. If you leave it out, it is `0`. On a tie, the earlier gene is expressed.

```ts
const dna: DnaDefinition = {
	genes: [
		{ activation: "edit-pending", translation: "edit-input", behavior: "apply-edit" },
		{ activation: "revision-changed", translation: "edit-input", behavior: "reconsider-edit", dominance: 10 },
		{ activation: "file-protected", translation: "edit-input", behavior: "wait-for-approval", dominance: 20 },
	],
}
```

### Expression

```ts
const edit = { path: "src/app.ts", readRevision: "a1", currentRevision: "a1", isProtected: false }

await expressGene(dna, edit)
// "apply src/app.ts"

await expressGene(dna, { ...edit, currentRevision: "b2" })
// "reconsider src/app.ts"

await expressGene(dna, { ...edit, currentRevision: "b2", isProtected: true })
// "wait for approval of src/app.ts"
```

If no gene is active, `expressGene` returns `undefined`.

If a gene names an activation, translation or behavior that isn't registered, `expressGene` throws an error, even when that gene isn't active. A safeguard with a typo in its name should never be skipped silently.
