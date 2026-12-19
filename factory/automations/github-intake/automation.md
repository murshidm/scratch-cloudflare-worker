---
displayName: GitHub issue intake
triggers:
  - provider: github
    event: issue_labeled
    filter:
      labels:
        in: [factory]
---
Pick up the issue and guide it through the blueprint.
Link the spec and the PR back to the issue.
