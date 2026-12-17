# machine-only-readme-line

One line explaining why the README only says "works on my machine": the machine has seen things, installed things, and agreed to take the secret to its grave. Running the program validates the line (single line, plain ASCII, exactly one pair of double quotes, the escalation kept in order), writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, reads it back to verify it is byte-identical, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
