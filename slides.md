---
theme: ./themes/theme-paname
title: Contributing to PANAME on GitHub
info: |
  Contributing to PANAME on GitHub — issues, pull requests, and code review
  done right. github.com/paname-lib/paname
themeConfig:
  footer: github.com/paname-lib/paname
  cover: white
layout: cover
---

# Contributing to PANAME on GitHub

The contribution workflow — from a first issue to a merged pull request

<div class="mt-3">
  <a href="https://github.com/paname-lib/paname" target="_blank">github.com/paname-lib/paname</a>
</div>

---
layout: section
---

# The contribution loop

One issue → one branch → one pull request → reviewed & merged

---
layout: title-only
class: mermaid-slide
---

# The contribution loop

```mermaid
flowchart LR
    A[File an issue] --> B[Create a branch]
    B --> C[Open a pull request]
    C --> D{Work in Draft}
    D --> D
    D --> E[Mark ready & request review]
    E --> F[Reviewer submits review]
    F --> G{Request changes?}
    G -->|Yes| H[Author makes changes]
    H --> E
    G -->|No / Approve| I[Merge]
```

---
layout: section
color: mousse
---

# Issues

Describe the work, correctly typed and prioritized

---
layout: default
---

# Filing an issue

Every contribution starts with a precise issue. Use the repo's **templates**:

- **Bug report** — something is broken
  - Steps to reproduce (a minimal reproducible example helps)
  - What happens, and why it's a problem
  - A suggested lead to fix it, plus any extra context
- **Feature request** — a new feature or change
  - The problem you want to solve
  - The behavior you'd like
  - Potential alternatives + extra context

> Every pull request must link back to an existing issue.

---
layout: two-cols-header
---

# Setting the Type field

Use GitHub's native **Type** field rather than type labels.
<hr>

::left::

## Feature

A **new feature or refactor** — adds or changes behavior in the code

## Bug

Something is **broken** and needs fixing

- The **Bug** and **Feature** templates set this automatically
- The old `type::feature-request` / `type::bug` label family does **not** exist on the repo — the field is the source of truth

::right::

## Task

**Mainly documentation or general admin / organization** — work that touches the project but **not** the code (e.g., changing GitHub settings, housekeeping)

---
layout: default
---

# Setting the Priority field

Set priorities with GitHub's native **Priority** field, not a label:

| Priority | Meaning                                              |
| -------- | ---------------------------------------------------- |
| **Urgent** | Blocks a release, actively breaking users — do now |
| **High**   | Important, should be scheduled soon                |
| **Medium** | Normal priority, nice to fill in a release         |
| **Low**    | Can wait; background improvements                  |

<div class="mt-10 text-sm">

Only mark **Urgent** when it's genuinely urgent — over-flagging burns goodwill.

</div>

---
layout: two-cols-header
class: labels-sm
---

# Labels: scope & category

Labels classify **what kind** of work an issue or PR is about. Use the ones that exist on the repo.

::left::

## Scope / kind

- `Documentation` - Changes to our documentation
- `Refactor` - Modifying structure of existing code
- `Architecture` - API or philosophical implications
- `Methods/Science` - Related to Science/Papers
- `Typing` - Related to our type system
- `Tests` - Specific to our test suite
- `Optimization` - Optimizing existing code
- `ML-Ops` - Relating to data flows and model lifecycle
- `Needs Research` - Issue still has pending questions
- `Nice to Have` - Low priority, optional issue

::right::

## Workflow / misc

- `good first issue` - great for newcomers
- `help wanted` - discussion on this issue welcome!
- `question` - general repo/project question
- `duplicate` - issue is a duplicate. should reference other issue
- `wontfix` - for us to say no to issues
- `AI Bugs` - code bugs found with AI
- `discussion` - a place for a discussion!

::bottom::

__**Remember!**__ This is a _public project_! Feel free to open up issues with `Needs Research` / `question` / `discussion` just to exchange half-baked ideas. We want to welcome outsides into our decision making.

---
layout: two-cols-header
class: labels-sm
---

# Labelling etiquette

::left::

Keep it light and purposeful:

- **Type**
    - `Feature` for a new feature or refactor
    - `Bug` for existing features that don't work as expected
    - `Task` for documentation / admin / organization (non-code project work)
- Add **1–2 category labels** so people can filter (`documentation`, `Tests`, …)
- Mark **`good first issue`** when it's beginner-friendly
- Don't stack labels just to describe — a cluttered issue is hard to triage

::right::
![](./images/issue-metadata.png.png)

::bottom::

**Decision flow:** *what is it?* → set **Type** · *how urgent?* → set **Priority** · *what area?* → add **1–2 labels**



---
layout: section
color: curry
---

# Opening a pull request

Branch, draft, then request review

---
layout: two-cols-header
---

# Branching for an issue

Branch off `origin/main` on your **own fork**, with the repo's convention.

::left::

## Convention

```bash
git checkout -b <issue_number>-<summary> origin/main
```

- `<issue_number>` links the branch to the issue (used in `Fix #<n>`)
- A short `<summary>` tells everyone what the branch does

::right::

## Example

```bash
# issue 28 → a dockerfile addition
git checkout -b 28-add-dockerfile origin/main
```

Keep the work **scope-limited** — one issue, one branch, one pull request.

::bottom::

Keeping new branches in your own fork keeps the main repo **uncluttered** and also promotes **one-PR, one-contributor**

---
layout: two-cols-header
---

# Opening a pull request

::left::

- **Describe how your code resolves the issue**
- **Labels** — PRs don't need labels, just a reference to their issue *except* if the implementation changes an API in which case set the `API Change` label
- **References**:
    - Link to relevant issues in the `Relationships` metadata
    - Writing "closes #XXX" in the body or in a commit will automatically link to that issue **and close it** when the PR is merged


::right::

> Open it as a **Draft** until it's truly ready for review.

![](./images/convert-to-draft.png.png)

---
layout: default
---

# Draft → ready for review

**Why keep a PR in Draft?**

- It **cannot be merged** while draft — safe
- Code owners are **not automatically requested** to review it — no notification spam
- Great for sharing work-in-progress and gathering early feedback

When you're done:

1. Verify your **CI checks run green**
2. Click **Ready for review** to take the draft off — review requests now kick in
3. You can put it back into Draft anytime if things change

---
layout: section
color: figue
---

# The review process

Reviewers from `@core-dev`, merge by `@team-review`

---
layout: default
---

# Requesting a review

You need **write access** to request a review.

- Suggested reviewers are informed by the files you changed (`git blame`)
- Pick the right person, or ping the team: **`@paname-lib/team-review`**
- After changes, **re-request the same reviewer** (the ⟳ icon in the sidebar)

<div class="font-mono text-sm mt-6">

Author request → reviewer reviews → author fixes → re-review (same reviewer) → approve ✅ → merge

</div>

Best practice: **wait for CI to go green** before requesting a review.

---
layout: default
---

# Review decision types

A reviewer submits one of three **decisions**:

| Decision            | Meaning                                                           |
| ------------------- | ----------------------------------------------------------------- |
| **Comment**         | General feedback, no approve / request-changes stance             |
| **Approve**         | The changes are ready to merge                                    |
| **Request changes** | Feedback the author must address **before** merging               |

Reviewers review **file by file**, mark files **Viewed**, and can make **suggestions** the author can apply in one click.

The cycle is naturally iterative. The clearer the review, the fewer round-trips.

---
layout: title-only
class: mermaid-slide
---

# The review loop

```mermaid {scale: 0.5}
sequenceDiagram
    autonumber
    participant A as Pull requester
    participant R as Reviewer

    A->>R: Submits PR / requests review
    loop Review cycle
        R->>R: Reviews file by file
        R-->>A: Comments / Request changes
        A->>A: Applies changes
        A-->>R: Re-requests review
    end
    R-->>A: Approve
    A-->>R: Merge
```

---
layout: highlight
---

# Use "Start review," not one-off comments ✅

- Line comments stay **pending** (only visible to you) until you **submit**
- Add all your comments, then submit **once** — as *Comment*, *Approve*, or *Request changes*
- One submitted review = a **single, clear decision**
- Use **"Make a Suggestion"** for concrete, apply-with-one-click fixes

<p>The goal: <strong>one clean approval</strong> that makes merging easy.</p>

![](./images/start-review.png.png)

---
layout: comparison
---

# Ways of making comments

::a::

## Standard Comment

Provide text associated with a specific line, block of lines or a file as a whole that the author can interpret to make the corresponding changes


::b::

## Code Suggestion

Provide a snippet of code that the author can approve/disapprove quickly as a replacement for the line(s) you have indicated. Done by adding a code-block with the `suggestion` meta,

~~~
```suggestion
replacement-code-here
```
~~~

::c::

## Push to their branch

This should be **avoided** without the express permission of the original author or if the original author has abandoned the work.

---
layout: comparison
---

# Approve vs Comment

::a::

## Comment

Just feedback — a review with **no verdict**.

The PR is left without a decision: nothing blocking, nothing approved.

::b::

## Approve

Feedback + an explicit **go-ahead to merge**.

Signals the changes are ready; it **unblocks merging**.

::c::

## Request changes

Feedback the author **must address** first.

Merging is blocked until the same reviewer approves.

::d::

## PR or Line Comments

Feel free to make comments outside of a review, but they are considered friendly suggestions or discussion.

---
layout: image
---

![](./images/submit-review.png)

---
layout: section
color: carbone
---

# Merging

Once approved, it can merge

---
layout: default
---

# Merging

- Once a PR is **approved**, it's ready to merge — on GitHub, **all `@core-dev` can merge** an approved PR
- A **Request changes** review blocks merging until the same reviewer approves
- In PANAME, the final merge is typically carried out by the **`@team-review`** team

**Merge hygiene**

- Re-check CI is green
- Keep the PR scope-limited to ease the merge
- Link the issue (`Fix #<n>` closes it on merge)

---
layout: default
---

# Cheat sheet

**Branch** — `<issue_number>-<summary>` from `origin/main` on your fork

**Type / Priority (fields)** — `Feature` | `Bug` | `Task` · `Urgent` | `High` | `Medium` | `Low`

**Labels** — 1–2 for scope: `documentation`, `Refactor`, `Tests`, `Architecture`, …

**PR** — link an issue · fill the checklist · open as **Draft** → **Ready** when CI is green

**Review** (by `@team-review`) — Batch comments into GitHub "review" · submit as *Comment* / *Approve* / *Request changes*

**Merge** — approved → mergeable; by `@core-dev`
---
layout: section
color: mousse
---

# Evolving the API

Gradual, versioned migration to the new API

---
layout: default
---

# API-changing contributions

When a change touches a **public API**, follow the staged lifecycle.

**Stage 1 — land the new API in `experimental/`**

- New code goes under `src/paname/experimental/` first
- Existing code gets a **`FutureWarning`** naming the version where the change lands

```python
import warnings

warnings.warn(
    "discoverable-extraction CLI will have major API changes in v1.0.0",
    FutureWarning,
    stacklevel=1,
)
```

---
layout: default
---

# API-changing contributions (2)

**Stage 2 — at the next major release**

1. Old code moves into a submodule named after the **previous major version** (e.g. `paname.v1`) with a **`DeprecationWarning`**
1. The `experimental` API **graduates** into the main module

This follows the 

- `FutureWarning` = *this API will change in version X*
- `DeprecationWarning` = *this old path is being removed*.


---
layout: end
---

# You've reached the end 🎊

github.com/paname-lib/paname · paname-lib.github.io/docs
