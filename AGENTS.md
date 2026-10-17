# Project Architecture Rules

- Keep ambient visual effects in a single pointer-events-free page layer so portfolio content and interactions remain accessible and independently maintainable.
- Keep section-title word reveals in the shared editorial heading with reduced-motion fallback so all portfolio sections animate consistently without duplicating markup.