# Tools

Separate programmable policy from host authority. Two steps.

1. **Granularity** (Shipper and Claude, [Agent-native Architectures](https://every.to/guides/agent-native)). Reproduce the shortcut's relied-on behavior with the proposed operations alone. Look for hidden facts such as tie order. Finish when each shortcut is replaceable by a demonstrated recipe, retained for a stated reason or blocked on a specific gap.

2. **Escape hatches** (AWS, [Customize constructs](https://docs.aws.amazon.com/cdk/v2/guide/cfn-layer.html)). Vary a policy the shortcut fixes while keeping validation in the host. In a simulator, submit an invalid request and compare state before and after. Finish with the alternative call path and evidence of rejection without unintended effects, marking untested constraints explicitly.
