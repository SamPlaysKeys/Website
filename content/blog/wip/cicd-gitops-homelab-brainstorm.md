---
title: "CI/CD, GitOps, and Homelab Decisions"
date: 2026-06-26
draft: true
type: Idea
status: draft
---

# Blog Brainstorm: CI/CD, GitOps, and Homelab Decisions

*This is a brainstorming document, not a finished post. It captures ideas for a future write-up on CI/CD philosophy and homelab tooling decisions.*

---

## Topics to cover

### 1. CI/CD best practices

- What does "good" CI/CD look like?
- Separation of concerns: build vs deploy vs release
- Idempotency. Running the same pipeline twice should produce the same result
- Immutable artifacts. Build once, deploy many
- Environment parity. Dev/test/prod should be as similar as possible
- Fast feedback loops. Fail early, fail loud
- Observability. Know what's deployed where

### 2. Declarative vs imperative

**Imperative:** "Run these commands in this order"
- Scripts, shell commands, step-by-step instructions
- Easier to understand initially
- Harder to maintain. What if step 3 fails halfway?
- State is implicit. You have to track what's been done

**Declarative:** "Here's the desired state, figure out how to get there"
- Manifests, configs, definitions
- System determines the delta between current and desired
- Idempotent by nature. Run it again, same result
- State is explicit. The config IS the documentation

**Examples:**
- Imperative: `docker run ...`, shell scripts, Ansible ad-hoc commands
- Declarative: Kubernetes manifests, Terraform, Docker Compose, Ansible playbooks (when idempotent)

**The shift:** Ask "what do I want" instead of "how do I do this". The tooling handles the how.

### 3. Pull-based vs push-based CI/CD

**Push-based (traditional):**
```
Developer pushes → CI runs → CI pushes changes to target
```
- GitHub Actions, Jenkins, traditional pipelines
- CI system needs credentials to target environments
- No drift detection. If someone manually changes something, CI doesn't know
- Single point of execution. If CI fails to run, nothing happens

**Pull-based (GitOps):**
```
Developer pushes → Target pulls from Git → Target reconciles itself
```
- ArgoCD, Flux, Komodo
- Target environment has credentials to Git (not reverse)
- Continuous reconciliation. Drift is detected and corrected
- Distributed execution. Each target is responsible for itself
- Git is the source of truth, not the CI system

**Why pull is often better:**
- Security: Target pulls, doesn't need to expose itself
- Reliability: Even if CI is down, targets can still reconcile
- Drift detection: Actual state is continuously compared to desired
- Audit trail: Git history IS the deployment history

**When push still makes sense:**
- Simple environments without drift concerns
- One-off tasks that aren't about maintaining state
- Environments that can't run agents (serverless, some PaaS)

### 4. Kubernetes vs Docker. Advantages and challenges

**Why Kubernetes:**
- Declarative by design. You describe desired state, k8s makes it happen
- Self-healing. Containers restart, reschedule, recover
- Scaling. Built-in horizontal scaling
- Service discovery. Containers find each other automatically
- Rich ecosystem. Helm, operators, ingress controllers, etc.
- Industry standard. Skills transfer, community support

**Why Kubernetes is hard:**
- Complexity tax. Lots of concepts (pods, deployments, services, ingress, PVCs...)
- Operational overhead. Control plane management, etcd, networking
- Overkill for small scale. Do you really need all this for 5 containers?
- Debugging is harder. More layers between you and the container
- YAML sprawl. Simple apps become 100+ lines of manifests

**Docker (standalone) advantages:**
- Simple mental model. Container runs, that's it
- Low overhead. Just Docker daemon
- Familiar tooling. docker-compose, straightforward commands
- Good enough for many use cases

**Docker challenges:**
- No built-in orchestration. You manage restarts, updates, scaling
- No declarative reconciliation. docker-compose up is imperative
- Drift is invisible. Manual changes stick until you re-deploy
- Limited self-healing. Container dies, stays dead until something restarts it

**The middle ground:**
- K3s/K0s. Lightweight Kubernetes, single binary
- Docker Swarm. Simpler orchestration (but declining ecosystem)
- Komodo. GitOps for Docker without Kubernetes complexity

### 5. Why Komodo for my homelab

**The problem I was solving:**
- Wanted GitOps benefits (drift detection, reconciliation, declarative config)
- Didn't want Kubernetes operational complexity for homelab scale
- Existing setup (GitHub Actions → Ansible) was push-based, no drift detection

**Options considered:**

| Option | Pros | Cons |
|--------|------|------|
| K3s + ArgoCD | True GitOps, familiar with ArgoCD | K8s complexity, more failure modes |
| Ansible Pull | Uses existing skills | DIY drift detection, not purpose-built |
| Portainer GitOps | Nice UI, GitOps features | Paid for full features, vendor lock-in |
| Komodo | Docker-native, GitOps built-in, simple | Newer project, smaller community |

**Why Komodo won:**
- ~2.5x less configuration than K8s equivalent
- Uses Docker Compose concepts I already know
- Pull-based GitOps with drift detection
- Didn't require learning Kubernetes operations for homelab
- Risk tolerance: K8s in homelab prod felt like overkill and added failure modes

**Trade-offs accepted:**
- Smaller community than Kubernetes ecosystem
- Fewer integrations and tooling options
- If I need K8s skills for work, I have a separate DevOCP cluster

---

## Potential structure for blog post

1. **Hook:** "I spent months over-engineering my homelab CI/CD before realizing I was solving the wrong problem"

2. **The state of CI/CD:** Quick overview of where the industry is

3. **Declarative vs Imperative:** The fundamental shift in thinking

4. **Pull vs Push:** Why GitOps matters (with concrete examples)

5. **The Kubernetes question:** When it's worth it and when it's not

6. **My decision:** Komodo for homelab. The reasoning and the trade-offs

7. **Takeaway:** Match the tool to the problem, not the hype

---

## References to include

- Komodo: https://komo.do
- ArgoCD: https://argoproj.github.io/cd/
- GitOps principles: https://opengitops.dev/
- K3s: https://k3s.io
