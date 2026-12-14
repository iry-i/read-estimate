# Contributing to read-estimate

Thank you for your interest in contributing!

## How to contribute

1. **Open an issue first**  
   Describe the bug or feature you want to work on. Wait for a quick confirmation if possible.

2. **Fork & clone**
   ```bash
   git clone https://github.com/iry-i/read-estimate.git
   cd read-estimate
   ```

3. **Create a feature branch**
   ```bash
   git checkout -b fix/short-description
   # or
   git checkout -b feature/short-description
   ```

4. **Make your changes**
   - Keep the code simple and zero-dependency.
   - Add or update tests for any new behavior.
   - Update the README if the public API changes.

5. **Run the tests**
   ```bash
   npm test
   ```

6. **Commit with clear messages**
   ```
   Add support for custom locale
   Fix: wordCount crashed on null
   Docs: improve usage example
   ```

7. **Open a Pull Request**
   - Link the related issue with `Closes #N`
   - Explain *what* and *why*
   - Describe how to test your change

## Code style

- Modern JavaScript (ES modules)
- Clear function and parameter names
- JSDoc comments on public functions
- Prefer small, focused functions

## Questions?

Open an issue or start a discussion. All skill levels are welcome.