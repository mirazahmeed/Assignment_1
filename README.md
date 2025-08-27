# Interfaces vs Types in TypeScript  

I used to think **interfaces** and **types** in TypeScript were the same thing… but after using both, I realized they each have their own vibe.  

---

## ✨ Interfaces
- Best for describing **objects** or **classes**.  
- You can **extend** them easily (inheritance feels natural).  
- They can be **merged** if you declare the same name twice (pretty cool for adding new fields).  

```ts
interface User {
  id: number
  name: string
}

interface User {
  email: string
}

// merged into one interface automatically
const person: User = {
  id: 1,
  name: "Miraz",
  email: "miraz@example.com"
}

## ✨ Types
- Super **flexible** and go beyond just objects.  
- Great for **unions** and **intersections**.  
- Can describe primitives, objects, functions, and more.  
- But unlike interfaces, you **can’t merge** two types with the same name.  

```ts
type Status = "success" | "error" | "loading"

type Point = { x: number } & { y: number }

type User = {
  id: number
  name: string
}

const status: Status = "loading"
const coordinate: Point = { x: 10, y: 20 }

# How I Decide Between TypeScript `interface` and `type`

💡 **How I Decide**

- If I’m modeling a shape of data (like `User`, `Product`, `Post`) → I go with **interface**.
- If I need **union types**, **function types**, or advanced stuff → I use **type**.
- Honestly, both work. It’s more about what feels natural for the situation.

🎯 **Final Thought**

At the end of the day, there’s no strict “winner.”

- **Interfaces** shine for structure and OOP-style design.
- **Types** shine for flexibility and complex compositions.

👉 **My advice:** just use whichever makes your code feel cleaner and easier to read.



## Understanding `keyof` in TypeScript

Honestly, the `keyof` keyword is one of those things in TypeScript that makes you go, *“Whoa, that’s actually really useful!”* The way I think about it is this: `keyof` lets you grab all the keys of an object type as a **union of string literals**. It’s like TypeScript is giving you a map of all the property names so you can use them safely elsewhere in your code.

Let me show you a quick example — this is exactly how I’d use it in real life:

```ts
interface User {
  id: number
  name: string
  email: string
}

// Get all keys of User as a type
type UserKeys = keyof User; // "id" | "name" | "email"

// Example usage
function getProperty(user: User, key: UserKeys) {
  return user[key];
}

const user: User = { id: 1, name: "Miraz", email: "miraz@example.com" }

const name = getProperty(user, "name"); // perfectly safe
const email = getProperty(user, "email"); // also safe
// const age = getProperty(user, "age"); // ❌ Error! "age" doesn't exist in User


What I love about this is that it **prevents mistakes**. You can’t accidentally try to access a property that doesn’t exist because TypeScript will catch it for you. It’s one of those little tools that make your code **safer and more predictable** without adding any runtime overhead.

So basically, whenever I need to **dynamically access object properties** or make my functions more **type-safe**, `keyof` is my go-to. It’s super handy for **utilities, generic functions, and even mapping objects**.
