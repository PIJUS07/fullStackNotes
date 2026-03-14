# Contributing to Full Stack Notes App

First off, thanks for considering contributing! It's people like you that make this app such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps which reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed after following the steps**
- **Explain which behavior you expected to see instead and why**
- **Include screenshots and animated GIFs if possible**
- **Include your environment details**: OS, Python version, Flask version, etc.

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested enhancement**
- **Provide specific examples to demonstrate the steps**
- **Describe the current behavior and expected behavior**
- **Explain why this enhancement would be useful**

### Pull Requests

- Fill in the required template
- Follow the Python code style guide
- Include appropriate test cases
- Update documentation as needed
- End all files with a newline

## Style Guides

### Python Code Style

- Follow [PEP 8](https://www.python.org/dev/peps/pep-0008/)
- Use meaningful variable names
- Add docstrings to functions
- Keep functions small and focused
- Add comments for complex logic

### Git Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally after the first line

### JavaScript Code Style

- Use meaningful variable names
- Add comments for complex logic
- Use arrow functions where appropriate
- Use const/let instead of var

### HTML/CSS Style

- Use semantic HTML5 elements
- Keep CSS organized and comment sections
- Use Bootstrap classes for consistency
- Test across different browsers

## Development Setup

1. Fork and clone the repo
2. Create a virtual environment: `python -m venv venv`
3. Activate it: `venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Create a feature branch: `git checkout -b feature/your-feature`
6. Make your changes
7. Test locally: `python main.py`
8. Commit with clear message: `git commit -m "Add: your feature"`
9. Push to your fork: `git push origin feature/your-feature`
10. Open a Pull Request

## Testing

Please write tests for new features:

```bash
# Run tests
pytest tests/ -v

# Run with coverage
pytest tests/ --cov=website
```

## Documentation

- Update README.md if you change functionality
- Update CHANGELOG.md with your changes
- Add docstrings to new functions
- Comment complex code sections

## Questions?

Don't hesitate to open an issue or discussion thread!

## License

By contributing, you agree that your contributions will be licensed under the same MIT License that covers the project.

---

Thank you for contributing! 🎉
