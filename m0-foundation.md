# Meraki – M0 Foundation Requirements

> **Status:** CLOSED
> **Scope:** Foundation & Architecture Baseline
> **Purpose:** Define immutable technical decisions for all Meraki packages

---

## 1. M0 Scope Definition

### Included

* Overall Meraki architecture (Core + Packages)
* Package structure & conventions
* Config, migration, and service provider standards
* Local development & release rules

### Excluded

* Business logic & business modules
* Complex permission / role strategies
* Domain-specific policies

---

## 2. Architecture Overview

### Core

* Holds system-wide concepts and abstractions
* Defines contracts and shared foundations
* **Must not depend on or reference any package**

### Packages

* Extend system functionality
* Depend on Core
* May reference other packages **only as a last resort**
* Circular dependency is strictly forbidden

---

## 3. Namespace & Structure Convention

### Namespace

```php
Meraki\Packages\{PackageName}
```

### Example

```php
Meraki\Packages\Activity
```

---

## 4. Configuration Strategy

### Location

```text
config/{package}.php
```

### Rules

* Config files live directly under root `config/`
* Default: one config file per package
* Multiple config files are allowed if domain separation is clear

### Loading

* Config must always be merged via `mergeConfigFrom`
* Publishing config is optional and only for override purposes

---

## 5. Vendor Publish Strategy

### Publish Tags

* `meraki-config` – publish all Meraki configs
* `meraki-migrations` – publish all Meraki migrations
* `{package-name}` – publish a specific package

### Rules

* Group publish is the default and recommended approach
* Package-level publish is optional for advanced use cases

---

## 6. Service Provider Convention

### Rules

* One package = one Service Provider
* Auto-discovery enabled by default
* No manual registration required

### Responsibilities

* Merge config
* Load migrations
* Register publish tags
* Register services / facades if needed

---

## 7. Development & Stability Rules

### Local Development

* Use `@dev` stability

### Release Usage

* Use tagged versions for external usage

### Stability Policy

* Mixed stability is allowed across Meraki packages
* Core packages should stabilize first

---

## 8. Facade Convention

* Facade names should prioritize developer experience
* Default facade naming is short and friendly (e.g. `Activity`)
* Facade conflicts can be resolved via aliasing by the user

---

## 9. Documentation Policy

* M0 documentation serves as a **decision record**, not a tutorial
* This document is the authoritative reference for foundation rules
* Changes to M0 require explicit architectural review

---

## 10. M0 Closure Statement

All foundational decisions required to safely develop M1+ packages are finalized.

> **M0 – Foundation is officially CLOSED.**
