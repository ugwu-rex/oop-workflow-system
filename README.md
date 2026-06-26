# oop-workflow-system

A JavaScript project demonstrating class inheritance and default parameters using a `Person` and `Worker` class hierarchy.

## Concepts Covered

- **Default parameters** - constructor arguments with fallback values when none are passed
- **Class inheritance** - `Worker` extends `Person` using the `extends` keyword
- **`super()` keyword** - passing inherited properties up to the parent constructor
- **Instance methods** - shared behaviors like `sleep()`, `work()`, and `doSomethingFun()`

## Classes

### `Person`
The base class. Accepts `name`, `age`, and `energy` with defaults of `'Tom'`, `20`, and `100`.

| Method | Effect |
|---|---|
| `sleep()` | `energy += 10` |
| `doSomethingFun()` | `energy -= 10` |
| `work()` | `energy -= 20` |

### `Worker` extends `Person`
Adds `xp` (default `0`) and `hourlyWage` (default `10`) on top of `Person`'s properties.

| Method | Effect |
|---|---|
| `goToWork()` | `xp += 10` |

## Examples

### `intern()` - Bob
```js
// name='Bob', age=21, energy=100, xp=0, hourlyWage=10
intern.goToWork();       // xp: 10
intern.work();           // energy: 80
intern.doSomethingFun(); // energy: 70
intern.work();           // energy: 50
```
**Final state:** energy `50`, xp `10`

### `manager()` - Alice
```js
// name='Alice', age=30, energy=100, xp=100, hourlyWage=30
manager.work();          // energy: 80
manager.doSomethingFun(); // energy: 70
manager.sleep();         // energy: 80
```
**Final state:** energy `80`, xp `100`

## How to Run

```bash
node index.js
```

Requires Node.js. No external dependencies.