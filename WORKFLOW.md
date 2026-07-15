# WORKFLOW.md — Settings Form: Vague vs. Precise Prompt

I built the same feature (a settings form with fields for display name, email, theme, notifications, and session duration) twice, using two different prompting approaches on two separate branches.

**Round one (`round-one`):** a single lazy sentence, "Add a settings form to this app," accepted as-is with no follow-up.

**Round two (`round-two`):** a detailed prompt specifying exact fields, a validation library (react-hook-form + zod), constraints on accessibility and error handling, example behavior, and a verification step requiring written and executed tests.

## Correctness

Round one's email field *looked* validated — typing garbage into it triggered an orange warning tooltip — but this turned out to be the browser's native `type="email"` behavior, not real application logic. No field was actually required; nothing stopped an empty submit. Round two used a real Zod schema, and I have proof it works: the AI wrote and ran unit tests covering empty-submit blocking, invalid-email blocking, and successful save to localStorage, all passing. That's the clearest correctness gap between the two — round one *appeared* validated but wasn't; round two was validated and verifiably tested.

## Accessibility

Round one relied on placeholder text inside inputs, with no confirmed `<label>` elements tied to fields. Round two explicitly required `<label htmlFor>` matched to input ids, satisfying a real accessibility baseline round one never addressed.

## Edge cases

Round one had no handling for empty or malformed input beyond whatever the browser does automatically. Round two explicitly tested and blocked both cases, and confirmed it via passing tests rather than my own manual checking.

## Review effort

Round one took seconds to write but left me to *discover* its validation was fake through manual poking — nothing told me it was weak. Round two took much longer upfront (writing the prompt, approving package installs, approving test runs, approving a package.json edit) but ended with actual test output as proof, meaning far less manual bug-hunting on my end. One real miss survived even round two: it never added a way to reach `/settings` from the home page, so the feature is functionally invisible without knowing the URL. Even a careful prompt doesn't catch everything unspecified.

## AI mistake I caught

The biggest one: round one's email field displaying a validation-looking warning that was actually just free browser behavior, not real app logic — an easy thing to mistake for "the AI built validation" if I hadn't manually tested edge cases.

## Time tradeoff — the actual lesson

Round two *felt* slower while I was writing the prompt and clicking through permission prompts. But end-to-end, round one was slower once you count the time I'd have spent manually finding and then explaining its bugs back to the AI. Round two front-loaded that cost into the prompt itself and came out the other side already verified.