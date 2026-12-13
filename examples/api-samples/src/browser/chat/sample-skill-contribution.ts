// *****************************************************************************
// Copyright (C) 2026 Yash Kakade and others.
//
// This program and the accompanying materials are made available under the
// terms of the Eclipse Public License v. 2.0 which is available at
// http://www.eclipse.org/legal/epl-2.0.
//
// This Source Code may also be made available under the following Secondary
// Licenses when the conditions for such availability set forth in the Eclipse
// Public License v. 2.0 are satisfied: GNU General Public License, version 2
// with the GNU Classpath Exception which is available at
// https://www.gnu.org/software/classpath/license.html.
//
// SPDX-License-Identifier: EPL-2.0 OR GPL-2.0-only WITH Classpath-exception-2.0
// *****************************************************************************

import { SkillContribution } from '@theia/ai-core/lib/browser/skill-service';
import { BuiltInSkillDefinition } from '@theia/ai-core/lib/common/skill';
import { injectable, interfaces } from '@theia/core/shared/inversify';

export function bindSampleSkillContribution(bind: interfaces.Bind): void {
    bind(SampleSkillContribution).toSelf().inSingletonScope();
    bind(SkillContribution).toService(SampleSkillContribution);
}

/**
 * Ships a built-in skill with the application. A skill of the same name in a workspace or user skill
 * directory, e.g. `.agents/skills/sample-commit-message/SKILL.md`, overrides it.
 */
@injectable()
export class SampleSkillContribution implements SkillContribution {

    getSkills(): BuiltInSkillDefinition[] {
        return [{
            name: 'sample-commit-message',
            description: 'Writes a commit message for the current changes in the Conventional Commits format. ' +
                'Use it when the user asks for a commit message.',
            content: `# Commit message

1. Look at the changes to commit.
2. Pick the type and the scope as described in references/TYPES.md.
3. Write a subject of at most 72 characters in the imperative mood, e.g. \`fix(core): keep the focus in the tree\`.
4. Add a body only when the reason for the change is not obvious from the subject.`,
            files: {
                'references/TYPES.md': `# Types

- feat: a new feature
- fix: a bug fix
- docs: documentation only
- refactor: a code change that neither fixes a bug nor adds a feature
- test: tests only
- chore: build, dependencies or tooling

The scope is the name of the changed package without the \`@theia/\` prefix.`
            }
        }];
    }
}
